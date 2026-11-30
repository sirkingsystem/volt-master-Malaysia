import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Crown,
  Database,
  LogOut,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  BLUEPRINT_LIMITS,
  College,
  MASTER_ADMIN_EMAIL,
  PlayerPublicProfile,
} from '../types/game';
import { JPK_MALAYSIA_COLLEGES, slugifyCollegeId } from '../data/jpkColleges';
import { sound } from '../lib/sound';

interface MasterAdminPanelProps {
  adminId: string;
  firebaseAdminUid: string | null;
  hasFirebaseAdminAccess: boolean;
  colleges: College[];
  players: PlayerPublicProfile[];
  onVerifyGoogleAdmin: () => Promise<void>;
  onLogoutAdmin: () => void;
  onBack: () => void;
}

type ActionTarget =
  | { kind: 'reset_player'; player: PlayerPublicProfile }
  | { kind: 'delete_player'; player: PlayerPublicProfile }
  | { kind: 'reset_college'; collegeId: string; collegeName: string; count: number }
  | { kind: 'reset_all'; count: number };

export const MasterAdminPanel: React.FC<MasterAdminPanelProps> = ({
  adminId,
  firebaseAdminUid,
  hasFirebaseAdminAccess,
  colleges,
  players,
  onVerifyGoogleAdmin,
  onLogoutAdmin,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'records' | 'colleges'>('records');

  // Colleges state
  const [newCollegeName, setNewCollegeName] = useState<string>('');
  const [collegeListSearch, setCollegeListSearch] = useState<string>('');
  const [collegeFormError, setCollegeFormError] = useState<string>('');
  const [savingCollege, setSavingCollege] = useState<boolean>(false);

  // Records & Reset/Delete state
  const [selectedRecordCollegeId, setSelectedRecordCollegeId] = useState<string>('ALL');
  const [pendingAction, setPendingAction] = useState<ActionTarget | null>(null);
  const [processingAction, setProcessingAction] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Merge Firestore colleges with any JPK/manual colleges present in trainee profiles
  const recordColleges = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number }>();

    colleges.forEach((c) => {
      map.set(c.id, { id: c.id, name: c.name, count: 0 });
    });

    players.forEach((p) => {
      const cid = p.collegeId || 'umum';
      const cname = p.collegeName || p.cohort || cid;
      const existing = map.get(cid);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(cid, { id: cid, name: cname, count: 1 });
      }
    });

    return Array.from(map.values()).sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name);
    });
  }, [colleges, players]);

  const collegesWithPlayers = useMemo(
    () => recordColleges.filter((c) => c.count > 0),
    [recordColleges]
  );

  const filteredManagedColleges = useMemo(() => {
    const q = collegeListSearch.trim().toLowerCase();
    if (!q) return colleges;
    return colleges.filter((c) => c.name.toLowerCase().includes(q) || c.id.includes(q));
  }, [colleges, collegeListSearch]);

  const filteredPlayers = useMemo(() => {
    const list =
      selectedRecordCollegeId === 'ALL'
        ? players
        : players.filter((p) => (p.collegeId || 'umum') === selectedRecordCollegeId);
    return [...list].sort((a, b) => b.totalScore - a.totalScore);
  }, [players, selectedRecordCollegeId]);

  const collegeStats = useMemo(() => {
    const total = filteredPlayers.length;
    const completed = filteredPlayers.filter((p) => p.finalCompleted).length;
    const avgScore =
      total > 0
        ? Math.round(filteredPlayers.reduce((sum, p) => sum + p.totalScore, 0) / total)
        : 0;
    return { total, completed, avgScore };
  }, [filteredPlayers]);

  const handleCreateCollege = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setCollegeFormError('');

    if (!hasFirebaseAdminAccess || !firebaseAdminUid) {
      setCollegeFormError(
        `Sila sahkan akaun Google pentadbir (${MASTER_ADMIN_EMAIL}) di atas terlebih dahulu.`
      );
      return;
    }

    const name = newCollegeName.trim();
    if (
      name.length < BLUEPRINT_LIMITS.collegeNameMinLength ||
      name.length > BLUEPRINT_LIMITS.collegeNameMaxLength
    ) {
      setCollegeFormError('Nama kolej mestilah antara 2 hingga 80 aksara.');
      return;
    }

    const baseId = slugifyCollegeId(name);
    const exists = colleges.some((c) => c.id === baseId);
    const collegeId = exists
      ? `${baseId.slice(0, 56)}-${Math.floor(100 + Math.random() * 900)}`
      : baseId;

    setSavingCollege(true);
    try {
      await setDoc(doc(db, 'colleges', collegeId), {
        id: collegeId,
        name,
        instructors: [],
        active: true,
        createdBy: firebaseAdminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      sound.playVictory();
      setNewCollegeName('');
      setStatusMessage(`Kolej "${name}" berjaya ditambah.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `colleges/${collegeId}`);
    } finally {
      setSavingCollege(false);
    }
  };

  const handleSeedAllJpkColleges = async (): Promise<void> => {
    if (!hasFirebaseAdminAccess || !firebaseAdminUid) {
      setCollegeFormError(
        `Sila sahkan akaun Google pentadbir (${MASTER_ADMIN_EMAIL}) terlebih dahulu.`
      );
      return;
    }

    const existingIds = new Set(colleges.map((c) => c.id));
    const missing = JPK_MALAYSIA_COLLEGES.filter((item) => !existingIds.has(item.id));
    if (missing.length === 0) {
      setStatusMessage('Semua senarai kolej JPK Malaysia telah pun wujud dalam pangkalan data.');
      return;
    }

    setSavingCollege(true);
    setCollegeFormError('');
    try {
      for (let i = 0; i < missing.length; i += 400) {
        const chunk = missing.slice(i, i + 400);
        const batch = writeBatch(db);
        chunk.forEach((item) => {
          batch.set(doc(db, 'colleges', item.id), {
            id: item.id,
            name: item.name,
            instructors: [],
            active: true,
            createdBy: firebaseAdminUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        });
        await batch.commit();
      }
      sound.playVictory();
      setStatusMessage(
        `${missing.length} kolej berdaftar JPK seluruh Malaysia berjaya disimpan ke pangkalan data.`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'colleges');
    } finally {
      setSavingCollege(false);
    }
  };

  const handleDeleteCollege = async (college: College): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'colleges', college.id));
      sound.playClick();
      if (selectedRecordCollegeId === college.id) {
        setSelectedRecordCollegeId('ALL');
      }
      setStatusMessage(`Kolej "${college.name}" telah dipadam daripada senarai admin.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `colleges/${college.id}`);
    }
  };

  // --- RESET & DELETE USER RECORDS IN FIRESTORE ---
  const resetPlayersList = async (targets: PlayerPublicProfile[]): Promise<void> => {
    if (targets.length === 0) return;

    const ops: Array<
      | { type: 'delete'; path: [string, string, string, string] }
      | { type: 'resetPlayer'; uid: string }
    > = [];

    for (const player of targets) {
      const progressSnap = await getDocs(
        query(
          collection(db, 'players', player.uid, 'topicProgress'),
          where('uid', '==', player.uid)
        )
      );
      progressSnap.forEach((docSnap) => {
        ops.push({
          type: 'delete',
          path: ['players', player.uid, 'topicProgress', docSnap.id],
        });
      });
      ops.push({ type: 'resetPlayer', uid: player.uid });
    }

    for (let i = 0; i < ops.length; i += 400) {
      const chunk = ops.slice(i, i + 400);
      const batch = writeBatch(db);
      for (const op of chunk) {
        if (op.type === 'delete') {
          batch.delete(doc(db, op.path[0], op.path[1], op.path[2], op.path[3]));
        } else {
          batch.update(doc(db, 'players', op.uid), {
            totalScore: 0,
            completedTopicsCount: 0,
            completedCUsCount: 0,
            finalCompleted: false,
            finalScore: 0,
            bestStreak: 0,
            completedTopics: [],
            completedCUs: [],
            completedLevels: [],
            updatedAt: serverTimestamp(),
          });
        }
      }
      await batch.commit();
    }
  };

  const deletePlayerCompletely = async (player: PlayerPublicProfile): Promise<void> => {
    const progressSnap = await getDocs(
      query(
        collection(db, 'players', player.uid, 'topicProgress'),
        where('uid', '==', player.uid)
      )
    );

    const batch = writeBatch(db);
    progressSnap.forEach((docSnap) => {
      batch.delete(doc(db, 'players', player.uid, 'topicProgress', docSnap.id));
    });
    batch.delete(doc(db, 'players', player.uid, 'private', 'account'));
    batch.delete(doc(db, 'players', player.uid));

    await batch.commit();
  };

  const handleConfirmAction = async (): Promise<void> => {
    if (!pendingAction) return;
    setProcessingAction(true);
    try {
      if (pendingAction.kind === 'reset_player') {
        await resetPlayersList([pendingAction.player]);
        setStatusMessage(
          `Rekod "${pendingAction.player.displayName}" telah ditetapkan semula ke 0.`
        );
      } else if (pendingAction.kind === 'delete_player') {
        await deletePlayerCompletely(pendingAction.player);
        setStatusMessage(
          `ID Pelatih "${pendingAction.player.displayName}" telah dipadam sepenuhnya.`
        );
      } else if (pendingAction.kind === 'reset_college') {
        const targets = players.filter(
          (p) => (p.collegeId || 'umum') === pendingAction.collegeId
        );
        await resetPlayersList(targets);
        setStatusMessage(
          `Semua ${targets.length} rekod pelatih bagi kolej ${pendingAction.collegeName} telah direset.`
        );
      } else {
        await resetPlayersList(players);
        setStatusMessage(
          `Semua ${players.length} rekod pelatih di semua kolej telah direset.`
        );
      }
      sound.playVictory();
      setPendingAction(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'players');
    } finally {
      setProcessingAction(false);
    }
  };

  const selectedCollegeName =
    selectedRecordCollegeId === 'ALL'
      ? 'Semua Kolej'
      : recordColleges.find((c) => c.id === selectedRecordCollegeId)?.name ||
        selectedRecordCollegeId;

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-[#0C1322] px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
          <div>
            <div className="font-mono-tech text-[11px] text-amber-400 font-bold">
              ID MASTER ADMIN: {adminId}
            </div>
            <h1 className="text-lg font-bold text-slate-50">
              Pusat Kawalan Master Admin
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogoutAdmin}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          Log Keluar Admin
        </button>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto p-4 md:p-8 space-y-6">
        {!hasFirebaseAdminAccess && (
          <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs md:text-sm text-amber-100">
              <strong>Pengesahan Pangkalan Data Diperlukan:</strong> Sila log masuk dengan akaun Google pentadbir (<span className="font-mono-tech">{MASTER_ADMIN_EMAIL}</span>) untuk membolehkan operasi padam/reset rekod pelatih dan kemas kini senarai kolej dalam Firestore.
            </div>
            <button
              type="button"
              onClick={() => void onVerifyGoogleAdmin()}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
            >
              Sahkan Google Pentadbir
            </button>
          </div>
        )}

        {statusMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs md:text-sm text-emerald-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{statusMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="text-emerald-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#0C1322] border border-slate-800 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('records')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'records'
                ? 'bg-slate-800 text-amber-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Rekod Pelatih · Reset & Padam ID ({players.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('colleges')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'colleges'
                ? 'bg-slate-800 text-emerald-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Senarai Kolej ({colleges.length} Tersimpan · {JPK_MALAYSIA_COLLEGES.length} JPK)
          </button>
        </div>

        {/* TAB 1: SEPARATED COLLEGE RECORDS, RESET & DELETE USER ID */}
        {activeTab === 'records' && (
          <section className="bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                  <Users className="w-4 h-4" />
                  <span>Pengasingan Rekod Mengikut Kolej</span>
                </div>
                <h2 className="text-lg font-bold text-slate-50 mt-0.5">
                  Urus Rekod Pelatih, Reset & Padam ID Pengguna
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedRecordCollegeId !== 'ALL' && filteredPlayers.length > 0 && (
                  <button
                    type="button"
                    disabled={!hasFirebaseAdminAccess}
                    onClick={() =>
                      setPendingAction({
                        kind: 'reset_college',
                        collegeId: selectedRecordCollegeId,
                        collegeName: selectedCollegeName,
                        count: filteredPlayers.length,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 disabled:opacity-40 text-amber-300 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Kolej Ini
                  </button>
                )}

                {players.length > 0 && (
                  <button
                    type="button"
                    disabled={!hasFirebaseAdminAccess}
                    onClick={() =>
                      setPendingAction({ kind: 'reset_all', count: players.length })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-500/15 border border-red-500/40 hover:bg-red-500/25 disabled:opacity-40 text-red-300 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Reset Semua Kolej
                  </button>
                )}
              </div>
            </div>

            {/* College Filter Dropdown + Quick Chips for Colleges with Active Trainees */}
            <div className="space-y-3 bg-[#090E1A] border border-slate-800 rounded-xl p-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <label
                  htmlFor="adminRecordCollegeSelect"
                  className="text-xs font-semibold text-slate-400 shrink-0"
                >
                  Tapis Kolej:
                </label>
                <select
                  id="adminRecordCollegeSelect"
                  value={selectedRecordCollegeId}
                  onChange={(e) => setSelectedRecordCollegeId(e.target.value)}
                  className="w-full sm:max-w-md px-3 py-2 rounded-lg bg-[#0C1322] border border-slate-700 text-xs font-medium text-slate-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="ALL">Semua Kolej ({players.length} Pelatih)</option>
                  {recordColleges.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.count} Pelatih)
                    </option>
                  ))}
                </select>
              </div>

              {collegesWithPlayers.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedRecordCollegeId('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedRecordCollegeId === 'ALL'
                        ? 'bg-slate-800 text-amber-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Semua Kolej ({players.length})
                  </button>
                  {collegesWithPlayers.slice(0, 12).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedRecordCollegeId(c.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        selectedRecordCollegeId === c.id
                          ? 'bg-slate-800 text-amber-400'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {c.name} ({c.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* College Summary Stats */}
            <div className="grid grid-cols-3 gap-3 bg-[#0C1322] border border-slate-800 rounded-xl p-3.5">
              <div>
                <div className="text-[11px] text-slate-400 truncate">Pelatih ({selectedCollegeName})</div>
                <div className="font-mono-tech text-lg font-bold text-slate-100 tabular-nums">
                  {collegeStats.total}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Tamat Cabaran Akhir</div>
                <div className="font-mono-tech text-lg font-bold text-emerald-400 tabular-nums">
                  {collegeStats.completed}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Purata Skor</div>
                <div className="font-mono-tech text-lg font-bold text-amber-400 tabular-nums">
                  {collegeStats.avgScore.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Trainees Record List */}
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredPlayers.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-800 rounded-xl">
                  Tiada rekod pelatih di bawah kategori kolej ini.
                </div>
              ) : (
                filteredPlayers.map((player) => (
                  <div
                    key={player.uid}
                    className="p-3.5 rounded-xl bg-[#0C1322] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={player.selfieDataUrl}
                        alt={player.displayName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-slate-100 truncate">
                            {player.displayName}
                          </span>
                          {player.finalCompleted && (
                            <Crown className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {player.collegeName || player.cohort}
                          {player.className
                            ? ` · Kelas: ${player.className}`
                            : player.instructorName
                            ? ` · Pengajar: ${player.instructorName}`
                            : ''}
                        </div>
                        <div className="font-mono-tech text-[10px] text-slate-500 truncate">
                          ID: {player.uid}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 justify-end">
                      <div className="text-right mr-1">
                        <div className="font-mono-tech text-sm font-bold text-amber-400 tabular-nums">
                          {player.totalScore.toLocaleString()}
                        </div>
                        <div className="font-mono-tech text-[10px] text-slate-400 tabular-nums">
                          {player.completedCUsCount}/{BLUEPRINT_LIMITS.maxCUsCount} CU ·{' '}
                          {player.completedTopicsCount}/{BLUEPRINT_LIMITS.maxTopicsCount} Tajuk
                          {player.completedLevels && player.completedLevels.length > 0
                            ? ` · ${player.completedLevels.join('+')}`
                            : player.finalCompleted
                            ? ' · T2'
                            : ''}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!hasFirebaseAdminAccess}
                        onClick={() => setPendingAction({ kind: 'reset_player', player })}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-900/50 disabled:opacity-40 text-xs font-medium text-slate-200 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0"
                      >
                        Reset
                      </button>

                      <button
                        type="button"
                        disabled={!hasFirebaseAdminAccess}
                        onClick={() => setPendingAction({ kind: 'delete_player', player })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-950/60 border border-red-500/30 hover:bg-red-900/60 disabled:opacity-40 text-xs font-medium text-red-300 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Padam ID
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 2: SETUP COLLEGES */}
        {activeTab === 'colleges' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <Building2 className="w-4 h-4" />
                  <span>Tetapan Senarai Kolej JPK</span>
                </div>
                <h2 className="text-lg font-bold text-slate-50 mt-0.5">
                  Daftar Kolej Tambahan atau Import JPK
                </h2>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Direktori terbina dalam sudah merangkumi <strong>{JPK_MALAYSIA_COLLEGES.length} kolej berdaftar JPK seluruh Malaysia</strong> (ILP, ADTEC, JMTI, IKBN/IKTBN, 86 Kolej Vokasional, IKM/KKTM/GIATMARA, Kolej Komuniti, Politeknik, ABM &amp; Pusat Bertauliah Negeri/Swasta), dan pelatih juga boleh memasukkan nama kolej secara manual.
                </p>
              </div>

              <button
                type="button"
                disabled={savingCollege || !hasFirebaseAdminAccess}
                onClick={() => void handleSeedAllJpkColleges()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 disabled:opacity-40 text-xs font-bold text-amber-300 transition-colors"
              >
                <Database className="w-4 h-4" />
                {savingCollege
                  ? 'Memuatkan Senarai JPK...'
                  : `Simpan Semua ${JPK_MALAYSIA_COLLEGES.length} Kolej JPK ke Firestore`}
              </button>

              <form onSubmit={(e) => void handleCreateCollege(e)} className="space-y-3.5 bg-[#0C1322] border border-slate-800 rounded-xl p-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Tambah Nama Kolej / Pusat Bertauliah Tersuai
                  </label>
                  <input
                    type="text"
                    required
                    value={newCollegeName}
                    onChange={(e) => setNewCollegeName(e.target.value)}
                    placeholder="Contoh: Pusat Latihan Kemahiran Khas"
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                {collegeFormError && (
                  <p className="text-xs text-red-400">{collegeFormError}</p>
                )}

                <button
                  type="submit"
                  disabled={savingCollege || !hasFirebaseAdminAccess}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  {savingCollege ? 'Menyimpan...' : 'Simpan Nama Kolej'}
                </button>
              </form>
            </section>

            <section className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-50">
                  Kolej Tersimpan di Pangkalan Data ({colleges.length})
                </h2>

                {colleges.length > 0 && (
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={collegeListSearch}
                      onChange={(e) => setCollegeListSearch(e.target.value)}
                      placeholder="Cari dalam senarai tersimpan..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#090E1A] border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                )}
              </div>

              {colleges.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8 border border-dashed border-slate-800 rounded-xl">
                  Tiada kolej tersuai disimpan dalam Firestore lagi (direktori terbina dalam {JPK_MALAYSIA_COLLEGES.length} kolej JPK dan mod manual sudah aktif untuk pelatih).
                </p>
              ) : filteredManagedColleges.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8 border border-dashed border-slate-800 rounded-xl">
                  Tiada kolej padan dengan carian "{collegeListSearch}".
                </p>
              ) : (
                <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                  {filteredManagedColleges.map((college) => (
                    <div
                      key={college.id}
                      className="p-3.5 rounded-xl bg-[#0C1322] border border-slate-800 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-100 truncate">{college.name}</h3>
                        <div className="text-[11px] text-slate-400 font-mono-tech">
                          {players.filter((p) => p.collegeId === college.id).length} Pelatih Berdaftar
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!hasFirebaseAdminAccess}
                        onClick={() => void handleDeleteCollege(college)}
                        title="Padam kolej"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-red-900/60 disabled:opacity-40 text-xs font-medium text-slate-300 hover:text-red-300 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Padam</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Confirmation Modal */}
      {pendingAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#111827] border border-red-500/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-red-400">
              {pendingAction.kind === 'delete_player' ? (
                <Trash2 className="w-6 h-6 shrink-0" />
              ) : (
                <ShieldAlert className="w-6 h-6 shrink-0" />
              )}
              <h3 className="text-lg font-bold text-slate-50">
                {pendingAction.kind === 'delete_player'
                  ? 'Sahkan Padam ID Pelatih'
                  : 'Sahkan Reset Rekod'}
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {pendingAction.kind === 'delete_player'
                ? `AMARAN: Anda pasti mahu MEMADAM ID pelatih "${pendingAction.player.displayName}" (${pendingAction.player.uid}) secara kekal? Profil dan semua rekod kuiznya akan dipadam.`
                : pendingAction.kind === 'reset_player'
                ? `Anda pasti mahu menetapkan semula semua markah dan kemajuan CU bagi pelatih "${pendingAction.player.displayName}" kepada sifar?`
                : pendingAction.kind === 'reset_college'
                ? `Anda pasti mahu menetapkan semula rekod bagi kesemua ${pendingAction.count} pelatih di kolej "${pendingAction.collegeName}"?`
                : `AMARAN MASTER ADMIN: Anda pasti mahu menetapkan semula kesemua ${pendingAction.count} rekod pelatih di SEMUA kolej kepada sifar?`}
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={processingAction}
                onClick={() => setPendingAction(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={processingAction}
                onClick={() => void handleConfirmAction()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {processingAction
                  ? 'Memproses...'
                  : pendingAction.kind === 'delete_player'
                  ? 'Ya, Padam ID'
                  : 'Ya, Reset Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
