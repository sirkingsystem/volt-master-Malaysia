import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, RefreshCw, ShieldCheck, AlertCircle } from 'lucide-react';
import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { sound } from '../lib/sound';
import { BLUEPRINT_LIMITS } from '../types/game';

interface LiveSelfieRegistrationProps {
  user: User;
  onRegistered: () => void;
  onCancelSignOut: () => void;
}

const COHORT_SUGGESTIONS = [
  'Bengkel Elektrik Tahap 2A',
  'Bengkel Elektrik Tahap 2B',
  'IKBN / ILP Elektrik',
  'Kolej Vokasional',
];

export const LiveSelfieRegistration: React.FC<LiveSelfieRegistrationProps> = ({
  user,
  onRegistered,
  onCancelSignOut,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraStatus, setCameraStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [cameraError, setCameraError] = useState<string>('');
  const [capturedDataUrl, setCapturedDataUrl] = useState<string>('');
  const [displayName, setDisplayName] = useState<string>(
    (user.displayName || '').slice(0, BLUEPRINT_LIMITS.displayNameMaxLength)
  );
  const [cohort, setCohort] = useState<string>('Bengkel Elektrik Tahap 2A');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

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

    // Mirror horizontally to match preview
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
    const trimmedCohort = cohort.trim();

    if (
      trimmedName.length < BLUEPRINT_LIMITS.displayNameMinLength ||
      trimmedName.length > BLUEPRINT_LIMITS.displayNameMaxLength
    ) {
      setFormError(
        `Nama paparan mestilah antara ${BLUEPRINT_LIMITS.displayNameMinLength} hingga ${BLUEPRINT_LIMITS.displayNameMaxLength} aksara.`
      );
      return;
    }

    if (
      trimmedCohort.length < BLUEPRINT_LIMITS.cohortMinLength ||
      trimmedCohort.length > BLUEPRINT_LIMITS.cohortMaxLength
    ) {
      setFormError(
        `Nama bengkel/kumpulan mestilah antara ${BLUEPRINT_LIMITS.cohortMinLength} hingga ${BLUEPRINT_LIMITS.cohortMaxLength} aksara.`
      );
      return;
    }

    if (!capturedDataUrl || !BLUEPRINT_LIMITS.selfiePattern.test(capturedDataUrl)) {
      setFormError('Anda wajib mengambil swafoto langsung melalui kamera sebelum mendaftar.');
      return;
    }

    setSubmitting(true);
    try {
      const batch = writeBatch(db);
      const playerRef = doc(db, 'players', user.uid);
      const privateRef = doc(db, 'players', user.uid, 'private', 'account');

      batch.set(playerRef, {
        uid: user.uid,
        displayName: trimmedName,
        cohort: trimmedCohort,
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
        <div className="md:col-span-6 bg-[#0B1220] p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-slate-800">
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

          {/* Square Viewfinder */}
          <div className="relative aspect-square w-full max-w-[280px] mx-auto rounded-xl overflow-hidden bg-slate-950 border-2 border-slate-700/80 flex items-center justify-center">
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
                    <div className="w-44 h-52 rounded-full border-2 border-dashed border-amber-400/60" />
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

          {/* Camera Action */}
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

        {/* Right: Registration Details */}
        <form onSubmit={(e) => void handleSubmit(e)} className="md:col-span-6 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <span className="text-xs text-slate-400">NOSS F432-005-2 · Pendaftaran Peserta</span>
              <h1 className="text-2xl font-bold text-slate-50 mt-1 text-balance">
                Lengkapkan Profil Juruelektrik
              </h1>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="displayName" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama Penuh / Nama Paparan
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

              <div>
                <label htmlFor="cohort" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Bengkel / Institusi / Kumpulan
                </label>
                <input
                  id="cohort"
                  type="text"
                  required
                  minLength={BLUEPRINT_LIMITS.cohortMinLength}
                  maxLength={BLUEPRINT_LIMITS.cohortMaxLength}
                  value={cohort}
                  onChange={(e) => setCohort(e.target.value)}
                  placeholder="Contoh: Bengkel Elektrik Tahap 2A"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {COHORT_SUGGESTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCohort(item)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        cohort === item
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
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
                    Gambar profil akan dikunci secara kekal semasa pendaftaran bagi memastikan kesahihan peserta.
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
              disabled={submitting || !capturedDataUrl}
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
