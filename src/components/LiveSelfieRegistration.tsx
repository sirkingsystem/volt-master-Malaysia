import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  Building2,
  Search,
  Edit3,
  ListFilter,
} from 'lucide-react';
import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { sound } from '../lib/sound';
import { BLUEPRINT_LIMITS, College } from '../types/game';
import {
  JPK_COLLEGE_CATEGORIES,
  JPK_MALAYSIA_COLLEGES,
  slugifyCollegeId,
} from '../data/jpkColleges';

interface LiveSelfieRegistrationProps {
  user: User;
  colleges: College[];
  isMasterAdmin: boolean;
  onOpenAdmin: () => void;
  onRegistered: () => void;
  onCancelSignOut: () => void;
}

interface CollegeOption {
  id: string;
  name: string;
  category: string;
  state: string;
  isAdminPinned?: boolean;
}

export const LiveSelfieRegistration: React.FC<LiveSelfieRegistrationProps> = ({
  user,
  colleges,
  isMasterAdmin,
  onOpenAdmin,
  onRegistered,
  onCancelSignOut,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Merge Master Admin active colleges (from Firestore) + full Malaysian JPK directory
  const directoryOptions = useMemo<CollegeOption[]>(() => {
    const deactivatedIds = new Set(
      colleges.filter((c) => !c.active).map((c) => c.id)
    );
    const deactivatedNames = new Set(
      colleges.filter((c) => !c.active).map((c) => c.name.trim().toLowerCase())
    );

    const byId = new Map<string, CollegeOption>();
    const seenNames = new Set<string>();

    // 1. Add active colleges configured by Master Admin first
    colleges
      .filter((c) => c.active)
      .forEach((c) => {
        const normName = c.name.trim().toLowerCase();
        const jpkMatch = JPK_MALAYSIA_COLLEGES.find(
          (j) => j.id === c.id || j.name.trim().toLowerCase() === normName
        );
        byId.set(c.id, {
          id: c.id,
          name: c.name,
          category: jpkMatch?.category || 'Tetapan Master Admin',
          state: jpkMatch?.state || 'Pusat Bertauliah Admin',
          isAdminPinned: true,
        });
        seenNames.add(normName);
      });

    // 2. Append remaining JPK Malaysia colleges
    JPK_MALAYSIA_COLLEGES.forEach((jpk) => {
      const normName = jpk.name.trim().toLowerCase();
      if (
        deactivatedIds.has(jpk.id) ||
        deactivatedNames.has(normName) ||
        byId.has(jpk.id) ||
        seenNames.has(normName)
      ) {
        return;
      }
      byId.set(jpk.id, {
        id: jpk.id,
        name: jpk.name,
        category: jpk.category,
        state: jpk.state,
      });
      seenNames.add(normName);
    });

    return Array.from(byId.values());
  }, [colleges]);

  const [cameraStatus, setCameraStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [cameraError, setCameraError] = useState<string>('');
  const [capturedDataUrl, setCapturedDataUrl] = useState<string>('');
  const [displayName, setDisplayName] = useState<string>(
    (user.displayName || '').slice(0, BLUEPRINT_LIMITS.displayNameMaxLength)
  );

  const [collegeEntryMode, setCollegeEntryMode] = useState<'select' | 'manual'>('select');
  const [collegeCategoryFilter, setCollegeCategoryFilter] = useState<string>('ALL');
  const [collegeSearch, setCollegeSearch] = useState<string>('');
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>('');
  const [manualCollegeName, setManualCollegeName] = useState<string>('');

  const [classNameInput, setClassNameInput] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  const filteredColleges = useMemo(() => {
    const q = collegeSearch.trim().toLowerCase();
    return directoryOptions.filter((c) => {
      if (collegeCategoryFilter === 'ADMIN' && !c.isAdminPinned) return false;
      if (
        collegeCategoryFilter !== 'ALL' &&
        collegeCategoryFilter !== 'ADMIN' &&
        c.category !== collegeCategoryFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [directoryOptions, collegeCategoryFilter, collegeSearch]);

  // Keep a valid college selected when filters change
  useEffect(() => {
    if (
      filteredColleges.length > 0 &&
      !filteredColleges.some((c) => c.id === selectedCollegeId)
    ) {
      setSelectedCollegeId(filteredColleges[0].id);
    }
  }, [filteredColleges, selectedCollegeId]);

  const selectedCollege = useMemo(
    () => filteredColleges.find((c) => c.id === selectedCollegeId) || null,
    [filteredColleges, selectedCollegeId]
  );

  const resolvedCollege = useMemo(() => {
    if (collegeEntryMode === 'manual') {
      const trimmed = manualCollegeName.trim();
      if (
        trimmed.length < BLUEPRINT_LIMITS.collegeNameMinLength ||
        trimmed.length > BLUEPRINT_LIMITS.collegeNameMaxLength
      ) {
        return null;
      }
      const exactMatch = directoryOptions.find(
        (c) => c.name.trim().toLowerCase() === trimmed.toLowerCase()
      );
      if (exactMatch) {
        return { id: exactMatch.id, name: exactMatch.name };
      }
      return {
        id: slugifyCollegeId(trimmed),
        name: trimmed,
      };
    }

    if (!selectedCollege) return null;
    return { id: selectedCollege.id, name: selectedCollege.name };
  }, [collegeEntryMode, manualCollegeName, directoryOptions, selectedCollege]);

  const stopStream = (): void => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const startCamera = async (): Promise<void> => {
    setCameraStatus('loading');
    setCameraError('');
    stopStream();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('error');
      setCameraError(
        'Pelayar anda tidak menyokong akses kamera langsung. Sila gunakan pelayar moden dengan kamera aktif.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraStatus('ready');
    } catch (err) {
      setCameraStatus('error');
      const message = err instanceof Error ? err.message : '';
      if (message.toLowerCase().includes('denied') || message.toLowerCase().includes('permission')) {
        setCameraError(
          'Kebenaran kamera ditolak. Sila benarkan akses kamera pada pelayar untuk mengambil swafoto pendaftaran secara langsung.'
        );
      } else {
        setCameraError(
          'Kamera tidak dapat diakses. Pastikan peranti mempunyai kamera aktif dan tidak sedang digunakan oleh aplikasi lain.'
        );
      }
    }
  };

  useEffect(() => {
    void startCamera();
    return () => {
      stopStream();
    };
  }, []);

  const handleCaptureSelfie = (): void => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream || !stream.active || video.readyState < 2) {
      setFormError('Suapan kamera langsung belum bersedia. Sila tunggu sebentar.');
      return;
    }

    const size = 192;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const vw = video.videoWidth || 640;
    const vh = video.videoHeight || 480;
    const minSide = Math.min(vw, vh);
    const sx = (vw - minSide) / 2;
    const sy = (vh - minSide) / 2;

    ctx.translate(size, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, minSide, minSide, 0, 0, size, size);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
    if (
      dataUrl.length > BLUEPRINT_LIMITS.selfieMaxLength ||
      !BLUEPRINT_LIMITS.selfiePattern.test(dataUrl)
    ) {
      setFormError('Saiz tangkapan gambar melebihi had. Sila cuba ambil semula.');
      return;
    }

    sound.playShutter();
    setCapturedDataUrl(dataUrl);
    setFormError('');
    stopStream();
  };

  const handleRetake = (): void => {
    sound.playClick();
    setCapturedDataUrl('');
    setFormError('');
    void startCamera();
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setFormError('');

    const trimmedName = displayName.trim();
    if (
      trimmedName.length < BLUEPRINT_LIMITS.displayNameMinLength ||
      trimmedName.length > BLUEPRINT_LIMITS.displayNameMaxLength
    ) {
      setFormError(
        `Nama paparan mestilah antara ${BLUEPRINT_LIMITS.displayNameMinLength} hingga ${BLUEPRINT_LIMITS.displayNameMaxLength} aksara.`
      );
      return;
    }

    if (!resolvedCollege) {
      setFormError(
        collegeEntryMode === 'manual'
          ? `Sila masukkan nama kolej antara ${BLUEPRINT_LIMITS.collegeNameMinLength} hingga ${BLUEPRINT_LIMITS.collegeNameMaxLength} aksara.`
          : 'Sila pilih nama kolej yang diduduki atau tukar ke mod Masuk Manual.'
      );
      return;
    }

    const trimmedClassName = classNameInput.trim();
    if (
      trimmedClassName.length < BLUEPRINT_LIMITS.classNameMinLength ||
      trimmedClassName.length > BLUEPRINT_LIMITS.classNameMaxLength
    ) {
      setFormError(
        `Nama kelas mestilah antara ${BLUEPRINT_LIMITS.classNameMinLength} hingga ${BLUEPRINT_LIMITS.classNameMaxLength} aksara.`
      );
      return;
    }

    if (!capturedDataUrl || !BLUEPRINT_LIMITS.selfiePattern.test(capturedDataUrl)) {
      setFormError('Anda wajib mengambil swafoto langsung melalui kamera sebelum mendaftar.');
      return;
    }

    const cohortLabel = `${resolvedCollege.name} · ${trimmedClassName}`.slice(
      0,
      BLUEPRINT_LIMITS.cohortMaxLength
    );

    setSubmitting(true);
    try {
      const batch = writeBatch(db);
      const playerRef = doc(db, 'players', user.uid);
      const privateRef = doc(db, 'players', user.uid, 'private', 'account');

      batch.set(playerRef, {
        uid: user.uid,
        displayName: trimmedName,
        cohort: cohortLabel,
        collegeId: resolvedCollege.id,
        collegeName: resolvedCollege.name,
        className: trimmedClassName,
        selfieDataUrl: capturedDataUrl,
        selfieVerified: true,
        totalScore: 0,
        completedTopicsCount: 0,
        completedCUsCount: 0,
        finalCompleted: false,
        finalScore: 0,
        bestStreak: 0,
        completedTopics: [],
        completedCUs: [],
        completedLevels: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      batch.set(privateRef, {
        uid: user.uid,
        email: (user.email || `${user.uid}@verified.local`).slice(0, 120),
        createdAt: serverTimestamp(),
      });

      await batch.commit();
      sound.playVictory();
      onRegistered();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `players/${user.uid}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex items-center justify-center p-4 md:p-8">
      <div className="max-w-4xl w-full bg-[#111827] border border-slate-700/70 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left: Live Camera Capture Zone */}
        <div className="md:col-span-5 bg-[#0B1220] p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-slate-800">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
              <Camera className="w-4 h-4" />
              <span>Pengesahan Kamera Langsung (Wajib)</span>
            </div>
            <h2 className="text-xl font-bold text-slate-50">Swafoto Profil Peserta</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Muat naik fail tidak dibenarkan. Sila ambil swafoto secara langsung melalui kamera aplikasi untuk mengesahkan identiti peserta di papan pendahulu.
            </p>
          </div>

          <div className="relative aspect-square w-full max-w-[260px] mx-auto rounded-xl overflow-hidden bg-slate-950 border-2 border-slate-700/80 flex items-center justify-center">
            {capturedDataUrl ? (
              <img
                src={capturedDataUrl}
                alt="Pratonton swafoto langsung"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover scale-x-[-1] ${
                    cameraStatus === 'ready' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {cameraStatus === 'ready' && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-48 rounded-full border-2 border-dashed border-amber-400/60" />
                  </div>
                )}
                {cameraStatus === 'loading' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
                    <Camera className="w-8 h-8 text-amber-400 animate-pulse" />
                    <span className="text-xs text-slate-300">Mengaktifkan kamera peranti...</span>
                  </div>
                )}
                {cameraStatus === 'error' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center bg-slate-950/95">
                    <AlertCircle className="w-8 h-8 text-red-400" />
                    <p className="text-xs text-red-200 leading-relaxed">{cameraError}</p>
                    <button
                      type="button"
                      onClick={() => void startCamera()}
                      className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      Cuba Aktifkan Semula
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            {!capturedDataUrl ? (
              <button
                type="button"
                disabled={cameraStatus !== 'ready'}
                onClick={handleCaptureSelfie}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Camera className="w-4 h-4" />
                Ambil Swafoto Langsung
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetake}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-4 h-4" />
                Ambil Semula Melalui Kamera
              </button>
            )}
          </div>
        </div>

        {/* Right: Registration & JPK College Selection / Manual Entry */}
        <form onSubmit={(e) => void handleSubmit(e)} className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs text-slate-400">NOSS Tahap 2, 3, 4 &amp; 5 · Pendaftaran Pelatih</span>
                <h1 className="text-2xl font-bold text-slate-50 mt-1 text-balance">
                  Pilih Kolej JPK &amp; Lengkapkan Profil
                </h1>
              </div>
              {isMasterAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    stopStream();
                    onOpenAdmin();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[11px] font-bold hover:bg-amber-500/25 shrink-0"
                >
                  Panel Admin
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="displayName" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama Penuh / Nama Paparan Pelatih
                </label>
                <input
                  id="displayName"
                  type="text"
                  required
                  minLength={BLUEPRINT_LIMITS.displayNameMinLength}
                  maxLength={BLUEPRINT_LIMITS.displayNameMaxLength}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Contoh: Ahmad Syafiq"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* College Mode Toggle: Pilih Senarai JPK vs Masuk Secara Manual */}
              <div className="space-y-2.5 p-3.5 rounded-xl bg-[#0C1322] border border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                    <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Nama Kolej / Pusat Bertauliah JPK</span>
                  </label>

                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#090E1A] border border-slate-700/80 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setCollegeEntryMode('select');
                        setFormError('');
                      }}
                      className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        collegeEntryMode === 'select'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <ListFilter className="w-3.5 h-3.5" />
                      <span>Pilih Senarai ({directoryOptions.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setCollegeEntryMode('manual');
                        setFormError('');
                      }}
                      className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        collegeEntryMode === 'manual'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Masuk Manual</span>
                    </button>
                  </div>
                </div>

                {collegeEntryMode === 'select' ? (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label htmlFor="collegeCategoryFilter" className="sr-only">
                          Kategori Institusi JPK
                        </label>
                        <select
                          id="collegeCategoryFilter"
                          value={collegeCategoryFilter}
                          onChange={(e) => setCollegeCategoryFilter(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                        >
                          <option value="ALL">Semua Kategori JPK ({directoryOptions.length})</option>
                          {colleges.some((c) => c.active) && (
                            <option value="ADMIN">Tetapan Master Admin</option>
                          )}
                          {JPK_COLLEGE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={collegeSearch}
                          onChange={(e) => setCollegeSearch(e.target.value)}
                          placeholder="Cari kolej / negeri..."
                          aria-label="Cari nama kolej atau negeri"
                          className="w-full pl-8 pr-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    {filteredColleges.length > 0 ? (
                      <div>
                        <select
                          id="collegeSelect"
                          value={selectedCollegeId}
                          onChange={(e) => setSelectedCollegeId(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                        >
                          {filteredColleges.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.isAdminPinned ? '★ ' : ''}
                              {c.name} ({c.state})
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5">
                          <span>
                            Menunjukkan {filteredColleges.length} kolej berdaftar JPK
                          </span>
                          <button
                            type="button"
                            onClick={() => setCollegeEntryMode('manual')}
                            className="text-amber-400 hover:text-amber-300 font-semibold"
                          >
                            Tiada dalam senarai? Masuk manual →
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span>Tiada kolej padan dengan carian "{collegeSearch}".</span>
                        <button
                          type="button"
                          onClick={() => {
                            setManualCollegeName(collegeSearch.trim().slice(0, BLUEPRINT_LIMITS.collegeNameMaxLength));
                            setCollegeEntryMode('manual');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
                        >
                          Guna Sebagai Nama Manual
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <input
                      id="manualCollegeInput"
                      type="text"
                      required
                      minLength={BLUEPRINT_LIMITS.collegeNameMinLength}
                      maxLength={BLUEPRINT_LIMITS.collegeNameMaxLength}
                      value={manualCollegeName}
                      onChange={(e) => setManualCollegeName(e.target.value)}
                      placeholder="Taip nama penuh kolej / Pusat Bertauliah JPK anda..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                    />
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Rekod anda tetap diasingkan mengikut nama kolej yang ditaip di papan pendahulu. Pastikan ejaan konsisten dengan rakan sekelas anda.
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="classNameInput" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama Kelas
                </label>
                <input
                  id="classNameInput"
                  type="text"
                  required
                  minLength={BLUEPRINT_LIMITS.classNameMinLength}
                  maxLength={BLUEPRINT_LIMITS.classNameMaxLength}
                  value={classNameInput}
                  onChange={(e) => setClassNameInput(e.target.value)}
                  placeholder="Contoh: PW2 Kelas A / 2 Elektrik 1"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <ShieldCheck
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    capturedDataUrl ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                />
                <div className="text-xs leading-relaxed">
                  <div className="font-semibold text-slate-200">
                    {capturedDataUrl ? 'Swafoto Langsung Disahkan' : 'Menunggu Tangkapan Swafoto'}
                  </div>
                  <p className="text-slate-400 mt-0.5">
                    Rekod anda akan diasingkan di bawah kolej pilihan dan gambar dikunci kekal.
                  </p>
                </div>
              </div>
            </div>

            {formError && (
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{formError}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onCancelSignOut}
              className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              Log Keluar
            </button>

            <button
              type="submit"
              disabled={submitting || !capturedDataUrl || !resolvedCollege}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="w-4 h-4" />
              {submitting ? 'Menyimpan Profil...' : 'Sahkan & Masuk Arena'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
