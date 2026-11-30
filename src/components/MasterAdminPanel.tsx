import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Crown,
  KeyRound,
  LogOut,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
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
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  BLUEPRINT_LIMITS,
  College,
  InstructorAccount,
  MASTER_ADMIN_EMAIL,
  PlayerPublicProfile,
} from '../types/game';
import { sound } from '../lib/sound';

interface MasterAdminPanelProps {
  adminToken: string;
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
  | { kind: 'delete_instructor'; instructor: InstructorAccount }
  | { kind: 'reset_college'; collegeId: string; collegeName: string; count: number }
  | { kind: 'reset_all'; count: number };

const STARTER_COLLEGES: Array<{ id: string; name: string; instructors: string[] }> = [
  {
    id: 'ikbn-peretak',
    name: 'IKBN Peretak',
    instructors: ['En. Azlan bin Ahmad', 'Pn. Norhayati binti Yusof'],
  },
  {
    id: 'ilp-kuala-langat',
    name: 'ILP Kuala Langat',
    instructors: ['En. Hafizuddin bin Razak', 'En. Faizal bin Ismail'],
  },
  {
    id: 'kv-shah-alam',
    name: 'Kolej Vokasional Shah Alam',
    instructors: ['Pn. Siti Nurhaliza binti Omar', 'En. Zulkifli bin Hassan'],
  },
  {
    id: 'adtec-melaka',
    name: 'ADTEC Melaka',
    instructors: ['En. Mohd Ridzuan bin Salleh'],
  },
];

function slugifyCollegeId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return base || `kolej-${Date.now()}`;
}

export const MasterAdminPanel: React.FC<MasterAdminPanelProps> = ({
  adminToken,
  adminId,
  firebaseAdminUid,
  hasFirebaseAdminAccess,
  colleges,
  players,
  onVerifyGoogleAdmin,
  onLogoutAdmin,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'records' | 'colleges' | 'instructors'>('records');

  // Colleges state
  const [newCollegeName, setNewCollegeName] = useState<string>('');
  const [newInstructorInput, setNewInstructorInput] = useState<string>('');
  const [newCollegeInstructors, setNewCollegeInstructors] = useState<string[]>([]);
  const [collegeFormError, setCollegeFormError] = useState<string>('');
  const [savingCollege, setSavingCollege] = useState<boolean>(false);
  const [editingCollegeId, setEditingCollegeId] = useState<string | null>(null);
  const [extraInstructorName, setExtraInstructorName] = useState<string>('');

  // Instructor IDs & Passwords state
  const CUSTOM_COLLEGE_VALUE = '__CUSTOM__';
  const [instructorAccounts, setInstructorAccounts] = useState<InstructorAccount[]>([]);
  const [instCollegeId, setInstCollegeId] = useState<string>(CUSTOM_COLLEGE_VALUE);
  const [instCustomCollegeName, setInstCustomCollegeName] = useState<string>('');
  const [instFullName, setInstFullName] = useState<string>('');
  const [instUsernameId, setInstUsernameId] = useState<string>('');
  const [instPassword, setInstPassword] = useState<string>('');
  const [instError, setInstError] = useState<string>('');
  const [instLoading, setInstLoading] = useState<boolean>(false);
  const [savingInst, setSavingInst] = useState<boolean>(false);
  const [resetPwdTarget, setResetPwdTarget] = useState<string | null>(null);
  const [resetPwdValue, setResetPwdValue] = useState<string>('');

  // Records & Reset/Delete state
  const [selectedRecordCollegeId, setSelectedRecordCollegeId] = useState<string>('ALL');
  const [pendingAction, setPendingAction] = useState<ActionTarget | null>(null);
  const [processingAction, setProcessingAction] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    if (colleges.length === 0) {
      setInstCollegeId(CUSTOM_COLLEGE_VALUE);
    } else if (
      instCollegeId !== CUSTOM_COLLEGE_VALUE &&
      !colleges.some((c) => c.id === instCollegeId)
    ) {
      setInstCollegeId(colleges[0].id);
    } else if (instCollegeId === CUSTOM_COLLEGE_VALUE && !instCustomCollegeName.trim()) {
      setInstCollegeId(colleges[0].id);
    }
  }, [colleges, instCollegeId, instCustomCollegeName]);

  const fetchInstructors = useCallback(async (): Promise<void> => {
    if (!adminToken) return;
    setInstLoading(true);
    try {
      const res = await fetch('/api/instructors', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        setInstError(errData.error || 'Gagal memuat turun senarai ID pengajar.');
        return;
      }
      const data = (await res.json()) as { instructors: InstructorAccount[] };
      setInstructorAccounts(data.instructors || []);
    } catch {
      setInstError('Ralat sambungan semasa memuatkan senarai pengajar.');
    } finally {
      setInstLoading(false);
    }
  }, [adminToken]);

  useEffect(() => {
    void fetchInstructors();
  }, [fetchInstructors]);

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

  const handleAddDraftInstructor = (): void => {
    const trimmed = newInstructorInput.trim();
    if (trimmed.length < BLUEPRINT_LIMITS.instructorNameMinLength) {
      setCollegeFormError('Nama pengajar terlalu pendek.');
      return;
    }
    if (newCollegeInstructors.includes(trimmed)) {
      setCollegeFormError('Nama pengajar sudah ditambah.');
      return;
    }
    if (newCollegeInstructors.length >= 20) {
      setCollegeFormError('Maksimum 20 orang pengajar bagi satu kolej.');
      return;
    }
    sound.playClick();
    setNewCollegeInstructors((prev) => [...prev, trimmed]);
    setNewInstructorInput('');
    setCollegeFormError('');
  };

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
    const pendingExtra = newInstructorInput.trim();
    const finalInstructors =
      pendingExtra.length >= 2 && !newCollegeInstructors.includes(pendingExtra)
        ? [...newCollegeInstructors, pendingExtra]
        : newCollegeInstructors;

    if (
      name.length < BLUEPRINT_LIMITS.collegeNameMinLength ||
      name.length > BLUEPRINT_LIMITS.collegeNameMaxLength
    ) {
      setCollegeFormError('Nama kolej mestilah antara 2 hingga 80 aksara.');
      return;
    }

    if (finalInstructors.length === 0) {
      setCollegeFormError('Sila tambah sekurang-kurangnya seorang nama pengajar bagi kolej ini.');
      return;
    }

    const baseId = slugifyCollegeId(name);
    const exists = colleges.some((c) => c.id === baseId);
    const collegeId = exists ? `${baseId}-${Math.floor(100 + Math.random() * 900)}` : baseId;

    setSavingCollege(true);
    try {
      await setDoc(doc(db, 'colleges', collegeId), {
        id: collegeId,
        name,
        instructors: finalInstructors,
        active: true,
        createdBy: firebaseAdminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      sound.playVictory();
      setNewCollegeName('');
      setNewInstructorInput('');
      setNewCollegeInstructors([]);
      setStatusMessage(`Kolej "${name}" berjaya ditambah.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `colleges/${collegeId}`);
    } finally {
      setSavingCollege(false);
    }
  };

  const handleSeedStarterColleges = async (): Promise<void> => {
    if (!hasFirebaseAdminAccess || !firebaseAdminUid) {
      setCollegeFormError(
        `Sila sahkan akaun Google pentadbir (${MASTER_ADMIN_EMAIL}) terlebih dahulu.`
      );
      return;
    }
    setSavingCollege(true);
    setCollegeFormError('');
    try {
      const batch = writeBatch(db);
      STARTER_COLLEGES.forEach((item) => {
        if (!colleges.some((c) => c.id === item.id)) {
          batch.set(doc(db, 'colleges', item.id), {
            id: item.id,
            name: item.name,
            instructors: item.instructors,
            active: true,
            createdBy: firebaseAdminUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
      await batch.commit();
      sound.playVictory();
      setStatusMessage('Senarai kolej contoh telah berjaya dimuatkan.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'colleges');
    } finally {
      setSavingCollege(false);
    }
  };

  const handleAddInstructorToCollege = async (college: College): Promise<void> => {
    const trimmed = extraInstructorName.trim();
    if (trimmed.length < 2 || college.instructors.includes(trimmed) || college.instructors.length >= 20) {
      return;
    }
    try {
      await updateDoc(doc(db, 'colleges', college.id), {
        instructors: [...college.instructors, trimmed],
        updatedAt: serverTimestamp(),
      });
      sound.playClick();
      setExtraInstructorName('');
      setEditingCollegeId(null);
      setStatusMessage(`Pengajar "${trimmed}" ditambah ke ${college.name}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `colleges/${college.id}`);
    }
  };

  const handleRemoveInstructorFromCollege = async (
    college: College,
    instructorToRemove: string
  ): Promise<void> => {
    if (college.instructors.length <= 1) {
      setCollegeFormError('Setiap kolej mesti mempunyai sekurang-kurangnya 1 orang pengajar.');
      return;
    }
    try {
      await updateDoc(doc(db, 'colleges', college.id), {
        instructors: college.instructors.filter((i) => i !== instructorToRemove),
        updatedAt: serverTimestamp(),
      });
      sound.playClick();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `colleges/${college.id}`);
    }
  };

  const handleDeleteCollege = async (college: College): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'colleges', college.id));
      sound.playClick();
      if (selectedRecordCollegeId === college.id) {
        setSelectedRecordCollegeId('ALL');
      }
      setStatusMessage(`Kolej "${college.name}" telah dipadam.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `colleges/${college.id}`);
    }
  };

  // --- CREATE / RESET / DELETE INSTRUCTOR ID & PASSWORD ---
  const handleCreateInstructorAccount = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setInstError('');

    const existingCollege =
      instCollegeId !== CUSTOM_COLLEGE_VALUE
        ? colleges.find((c) => c.id === instCollegeId)
        : undefined;

    const customName = instCustomCollegeName.trim();
    const targetCollegeId = existingCollege
      ? existingCollege.id
      : slugifyCollegeId(customName);
    const targetCollegeName = existingCollege ? existingCollege.name : customName;

    if (!existingCollege && (customName.length < 2 || customName.length > 80)) {
      setInstError('Sila pilih kolej atau masukkan nama kolej (2–80 aksara).');
      return;
    }

    setSavingInst(true);
    try {
      const res = await fetch('/api/instructors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          instructorId: instUsernameId.trim(),
          instructorName: instFullName.trim(),
          collegeId: targetCollegeId,
          collegeName: targetCollegeName,
          password: instPassword,
        }),
      });
      const data = (await res.json()) as {
        instructor?: InstructorAccount;
        error?: string;
      };
      if (!res.ok || !data.instructor) {
        setInstError(data.error || 'Gagal mencipta ID pengajar.');
        return;
      }

      // Sync instructor/college into Firestore when Firebase Admin is connected
      if (hasFirebaseAdminAccess && firebaseAdminUid) {
        try {
          if (existingCollege) {
            if (
              !existingCollege.instructors.includes(data.instructor.instructorName) &&
              existingCollege.instructors.length < 20
            ) {
              await updateDoc(doc(db, 'colleges', existingCollege.id), {
                instructors: [
                  ...existingCollege.instructors,
                  data.instructor.instructorName,
                ],
                updatedAt: serverTimestamp(),
              });
            }
          } else {
            await setDoc(doc(db, 'colleges', targetCollegeId), {
              id: targetCollegeId,
              name: targetCollegeName,
              instructors: [data.instructor.instructorName],
              active: true,
              createdBy: firebaseAdminUid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch {
          // Do not fail instructor creation if optional Firestore sync is blocked
        }
      }

      sound.playVictory();
      setInstFullName('');
      setInstUsernameId('');
      setInstPassword('');
      setInstCustomCollegeName('');
      setInstructorAccounts((prev) => [data.instructor!, ...prev]);
      setStatusMessage(
        `ID Pengajar "${data.instructor.instructorId}" untuk ${targetCollegeName} berjaya dicipta.`
      );
      await fetchInstructors();
    } catch {
      setInstError('Ralat pelayan semasa mencipta akaun pengajar.');
    } finally {
      setSavingInst(false);
    }
  };

  const handleUpdateInstructorPassword = async (instructorId: string): Promise<void> => {
    if (resetPwdValue.length < 6) {
      setInstError('Kata laluan baharu mestilah sekurang-kurangnya 6 aksara.');
      return;
    }
    setInstError('');
    try {
      const res = await fetch(
        `/api/instructors/${encodeURIComponent(instructorId)}/password`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ password: resetPwdValue }),
        }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setInstError(data.error || 'Gagal mengemas kini kata laluan.');
        return;
      }
      sound.playVictory();
      setResetPwdTarget(null);
      setResetPwdValue('');
      setStatusMessage(`Kata laluan bagi ID Pengajar "${instructorId}" telah dikemas kini.`);
    } catch {
      setInstError('Ralat pelayan semasa menukar kata laluan.');
    }
  };

  const handleDeleteInstructorAccount = async (
    instructor: InstructorAccount
  ): Promise<void> => {
    setInstError('');
    const res = await fetch(
      `/api/instructors/${encodeURIComponent(instructor.instructorId)}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      }
    );
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setInstError(data.error || 'Gagal memadam ID pengajar.');
      throw new Error(data.error || 'Gagal memadam ID pengajar.');
    }

    // Optionally remove from college instructors list in Firestore if > 1 instructor remains
    if (hasFirebaseAdminAccess) {
      const matchedCollege = colleges.find((c) => c.id === instructor.collegeId);
      if (
        matchedCollege &&
        matchedCollege.instructors.includes(instructor.instructorName) &&
        matchedCollege.instructors.length > 1
      ) {
        try {
          await updateDoc(doc(db, 'colleges', matchedCollege.id), {
            instructors: matchedCollege.instructors.filter(
              (n) => n !== instructor.instructorName
            ),
            updatedAt: serverTimestamp(),
          });
        } catch {
          // Ignore optional Firestore sync error
        }
      }
    }

    setInstructorAccounts((prev) =>
      prev.filter((item) => item.instructorId !== instructor.instructorId)
    );
    setStatusMessage(`ID Pengajar "${instructor.instructorId}" telah dipadam.`);
    await fetchInstructors();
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
      if (pendingAction.kind === 'delete_instructor') {
        await handleDeleteInstructorAccount(pendingAction.instructor);
        sound.playClick();
        setPendingAction(null);
        return;
      }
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
      if (pendingAction.kind !== 'delete_instructor') {
        handleFirestoreError(err, OperationType.WRITE, 'players');
      } else {
        setPendingAction(null);
      }
    } finally {
      setProcessingAction(false);
    }
  };

  const selectedCollegeName =
    selectedRecordCollegeId === 'ALL'
      ? 'Semua Kolej'
      : colleges.find((c) => c.id === selectedRecordCollegeId)?.name || selectedRecordCollegeId;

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
            onClick={() => setActiveTab('instructors')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'instructors'
                ? 'bg-slate-800 text-sky-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ID & Kata Laluan Pengajar ({instructorAccounts.length})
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
            Senarai Kolej ({colleges.length})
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

            {/* College Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#090E1A] border border-slate-800 rounded-xl">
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
              {colleges.map((c) => {
                const count = players.filter((p) => p.collegeId === c.id).length;
                return (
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
                    {c.name} ({count})
                  </button>
                );
              })}
            </div>

            {/* College Summary Stats */}
            <div className="grid grid-cols-3 gap-3 bg-[#0C1322] border border-slate-800 rounded-xl p-3.5">
              <div>
                <div className="text-[11px] text-slate-400">Pelatih ({selectedCollegeName})</div>
                <div className="font-mono-tech text-lg font-bold text-slate-100 tabular-nums">
                  {collegeStats.total}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Tamat Tahap 2</div>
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
                          {player.instructorName ? ` · Pengajar: ${player.instructorName}` : ''}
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
                          {player.completedCUsCount}/4 CU · {player.completedTopicsCount}/13 Tajuk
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

        {/* TAB 2: CREATE INSTRUCTOR ID & PASSWORD */}
        {activeTab === 'instructors' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold">
                  <KeyRound className="w-4 h-4" />
                  <span>Cipta Akaun Pengajar</span>
                </div>
                <h2 className="text-lg font-bold text-slate-50 mt-0.5">
                  Buat ID & Kata Laluan Pengajar
                </h2>
              </div>

              <form onSubmit={(e) => void handleCreateInstructorAccount(e)} className="space-y-3.5">
                {colleges.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Kolej Pengajar
                    </label>
                    <select
                      value={instCollegeId}
                      onChange={(e) => setInstCollegeId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-400"
                    >
                      {colleges.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                      <option value={CUSTOM_COLLEGE_VALUE}>
                        + Masukkan Nama Kolej Baharu...
                      </option>
                    </select>
                  </div>
                )}

                {(colleges.length === 0 || instCollegeId === CUSTOM_COLLEGE_VALUE) && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Nama Kolej / Pusat Bertauliah
                    </label>
                    <input
                      type="text"
                      required
                      value={instCustomCollegeName}
                      onChange={(e) => setInstCustomCollegeName(e.target.value)}
                      placeholder="Contoh: IKBN Peretak"
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-400"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Penuh Pengajar
                  </label>
                  <input
                    type="text"
                    required
                    value={instFullName}
                    onChange={(e) => setInstFullName(e.target.value)}
                    placeholder="Contoh: En. Azlan bin Ahmad"
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    ID Pengajar (untuk log masuk)
                  </label>
                  <input
                    type="text"
                    required
                    value={instUsernameId}
                    onChange={(e) => setInstUsernameId(e.target.value)}
                    placeholder="Contoh: pengajar_azlan"
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm font-mono-tech text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kata Laluan Pengajar (minimum 6 aksara)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={instPassword}
                    onChange={(e) => setInstPassword(e.target.value)}
                    placeholder="Tetapkan kata laluan"
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-400"
                  />
                </div>

                {instError && <p className="text-xs text-red-400">{instError}</p>}

                <button
                  type="submit"
                  disabled={savingInst}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 text-slate-950 font-bold text-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  {savingInst ? 'Mencipta ID...' : 'Cipta ID & Kata Laluan Pengajar'}
                </button>
              </form>
            </section>

            <section className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-50">
                  Senarai ID Pengajar Berdaftar
                </h2>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-slate-400">
                    {instructorAccounts.length} Akaun
                  </span>
                  <button
                    type="button"
                    disabled={instLoading}
                    onClick={() => void fetchInstructors()}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-300"
                  >
                    {instLoading ? 'Memuat...' : 'Segar Semula'}
                  </button>
                </div>
              </div>

              {instError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                  {instError}
                </div>
              )}

              {instructorAccounts.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-800 rounded-xl">
                  Belum ada ID Pengajar dicipta. Gunakan borang di sebelah kiri untuk mencipta ID dan kata laluan pengajar.
                </div>
              ) : (
                <div className="space-y-3">
                  {instructorAccounts.map((inst) => (
                    <div
                      key={inst.instructorId}
                      className="p-4 rounded-xl bg-[#0C1322] border border-slate-800 space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="font-mono-tech text-xs font-bold text-sky-400">
                            ID: {inst.instructorId}
                          </div>
                          <div className="text-sm font-bold text-slate-100 mt-0.5">
                            {inst.instructorName}
                          </div>
                          <div className="text-xs text-slate-400">{inst.collegeName}</div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setResetPwdTarget(
                                resetPwdTarget === inst.instructorId ? null : inst.instructorId
                              );
                              setResetPwdValue('');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0"
                          >
                            Tukar Kata Laluan
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingAction({ kind: 'delete_instructor', instructor: inst })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-950/60 border border-red-500/30 hover:bg-red-900/60 text-xs font-medium text-red-300 whitespace-nowrap shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Padam ID</span>
                          </button>
                        </div>
                      </div>

                      {resetPwdTarget === inst.instructorId && (
                        <div className="flex gap-2 pt-1">
                          <input
                            type="password"
                            value={resetPwdValue}
                            onChange={(e) => setResetPwdValue(e.target.value)}
                            placeholder="Kata laluan baharu (min 6 aksara)"
                            className="flex-1 px-3 py-1.5 rounded-lg bg-[#090E1A] border border-slate-700 text-xs text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => void handleUpdateInstructorPassword(inst.instructorId)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
                          >
                            Simpan
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 3: SETUP COLLEGES & INSTRUCTORS */}
        {activeTab === 'colleges' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                    <Building2 className="w-4 h-4" />
                    <span>Tetapan Kolej & Pengajar</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-50 mt-0.5">
                    Daftar Nama Kolej Baharu
                  </h2>
                </div>

                {colleges.length === 0 && (
                  <button
                    type="button"
                    disabled={savingCollege || !hasFirebaseAdminAccess}
                    onClick={() => void handleSeedStarterColleges()}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-amber-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    Muat Kolej Contoh
                  </button>
                )}
              </div>

              <form onSubmit={(e) => void handleCreateCollege(e)} className="space-y-3.5 bg-[#0C1322] border border-slate-800 rounded-xl p-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Kolej / Pusat Bertauliah
                  </label>
                  <input
                    type="text"
                    value={newCollegeName}
                    onChange={(e) => setNewCollegeName(e.target.value)}
                    placeholder="Contoh: IKBN Peretak / KV Shah Alam"
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Tambah Nama Pengajar Kolej
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newInstructorInput}
                      onChange={(e) => setNewInstructorInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddDraftInstructor();
                        }
                      }}
                      placeholder="Contoh: En. Azlan bin Ahmad"
                      className="flex-1 px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={handleAddDraftInstructor}
                      className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      + Pengajar
                    </button>
                  </div>

                  {newCollegeInstructors.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {newCollegeInstructors.map((inst) => (
                        <span
                          key={inst}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-xs text-slate-200"
                        >
                          <span>{inst}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setNewCollegeInstructors((prev) => prev.filter((x) => x !== inst))
                            }
                            className="text-slate-400 hover:text-red-400"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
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
                  {savingCollege ? 'Menyimpan...' : 'Simpan Kolej & Pengajar'}
                </button>
              </form>
            </section>

            <section className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-3">
              <h2 className="text-lg font-bold text-slate-50">
                Senarai Kolej Aktif
              </h2>

              {colleges.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8 border border-dashed border-slate-800 rounded-xl">
                  Tiada kolej didaftarkan lagi.
                </p>
              ) : (
                colleges.map((college) => (
                  <div
                    key={college.id}
                    className="p-4 rounded-xl bg-[#0C1322] border border-slate-800 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-100">{college.name}</h3>
                        <div className="text-[11px] text-slate-400 font-mono-tech">
                          {players.filter((p) => p.collegeId === college.id).length} Pelatih Berdaftar
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={!hasFirebaseAdminAccess}
                          onClick={() =>
                            setEditingCollegeId(
                              editingCollegeId === college.id ? null : college.id
                            )
                          }
                          title="Tambah pengajar"
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={!hasFirebaseAdminAccess}
                          onClick={() => void handleDeleteCollege(college)}
                          title="Padam kolej"
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/60 disabled:opacity-40 text-slate-300 hover:text-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {college.instructors.map((inst) => (
                        <span
                          key={inst}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[11px] text-slate-300"
                        >
                          <span>{inst}</span>
                          {college.instructors.length > 1 && hasFirebaseAdminAccess && (
                            <button
                              type="button"
                              onClick={() => void handleRemoveInstructorFromCollege(college, inst)}
                              className="text-slate-500 hover:text-red-400"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </span>
                      ))}
                    </div>

                    {editingCollegeId === college.id && (
                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          value={extraInstructorName}
                          onChange={(e) => setExtraInstructorName(e.target.value)}
                          placeholder="Nama pengajar baharu"
                          className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#090E1A] border border-slate-700 text-xs text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() => void handleAddInstructorToCollege(college)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
                        >
                          Tambah
                        </button>
                      </div>
                    )}
                  </div>
                ))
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
              {pendingAction.kind === 'delete_player' ||
              pendingAction.kind === 'delete_instructor' ? (
                <Trash2 className="w-6 h-6 shrink-0" />
              ) : (
                <ShieldAlert className="w-6 h-6 shrink-0" />
              )}
              <h3 className="text-lg font-bold text-slate-50">
                {pendingAction.kind === 'delete_player'
                  ? 'Sahkan Padam ID Pelatih'
                  : pendingAction.kind === 'delete_instructor'
                  ? 'Sahkan Padam ID Pengajar'
                  : 'Sahkan Reset Rekod'}
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {pendingAction.kind === 'delete_player'
                ? `AMARAN: Anda pasti mahu MEMADAM ID pelatih "${pendingAction.player.displayName}" (${pendingAction.player.uid}) secara kekal? Profil dan semua rekod kuiznya akan dipadam.`
                : pendingAction.kind === 'delete_instructor'
                ? `Anda pasti mahu MEMADAM ID pengajar "${pendingAction.instructor.instructorId}" (${pendingAction.instructor.instructorName} — ${pendingAction.instructor.collegeName})? Akaun pengajar ini tidak lagi boleh log masuk.`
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
                  : pendingAction.kind === 'delete_player' ||
                    pendingAction.kind === 'delete_instructor'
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
