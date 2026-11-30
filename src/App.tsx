import React, { useEffect, useMemo, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Crown,
  KeyRound,
  Lock,
  LogOut,
  Play,
  Settings,
  ShieldCheck,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase';
import {
  ALL_WORK_ACTIVITIES,
  COMPETENCY_UNITS,
  FINAL_CHALLENGE,
  FINAL_CHALLENGE_ID,
  FINAL_CREST_IMAGE,
  HERO_ARENA_IMAGE,
} from './data/curriculum';
import {
  AppScreen,
  BLUEPRINT_LIMITS,
  College,
  InstructorSession,
  MASTER_ADMIN_EMAIL,
  MASTER_ADMIN_ID_DEFAULT,
  PlayerPublicProfile,
  TopicProgressRecord,
  WorkActivity,
} from './types/game';
import { sound } from './lib/sound';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LiveSelfieRegistration } from './components/LiveSelfieRegistration';
import { LeaderboardPanel } from './components/LeaderboardPanel';
import { QuizArena } from './components/QuizArena';
import { MasterAdminPanel } from './components/MasterAdminPanel';
import { StaffLoginModal } from './components/StaffLoginModal';
import { InstructorPanel } from './components/InstructorPanel';

function MainApp() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [signingIn, setSigningIn] = useState<boolean>(false);

  // Staff sessions kept strictly in JS/React memory (never localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminId, setAdminId] = useState<string>(MASTER_ADMIN_ID_DEFAULT);
  const [instructorToken, setInstructorToken] = useState<string | null>(null);
  const [instructorSession, setInstructorSession] = useState<InstructorSession | null>(null);
  const [showStaffModal, setShowStaffModal] = useState<boolean>(false);
  const [staffModalTab, setStaffModalTab] = useState<'admin' | 'instructor'>('admin');

  const [hasAdminDoc, setHasAdminDoc] = useState<boolean>(false);
  const [colleges, setColleges] = useState<College[]>([]);
  const [players, setPlayers] = useState<PlayerPublicProfile[]>([]);
  const [myProfile, setMyProfile] = useState<PlayerPublicProfile | null>(null);
  const [profileChecked, setProfileChecked] = useState<boolean>(false);
  const [topicProgress, setTopicProgress] = useState<Record<string, TopicProgressRecord>>({});

  const [screen, setScreen] = useState<AppScreen>('TITLE');
  const [activeActivity, setActiveActivity] = useState<WorkActivity | null>(null);
  const [selectedCUId, setSelectedCUId] = useState<string>('C01');
  const [muted, setMuted] = useState<boolean>(sound.isMuted());

  const hasFirebaseAdminAccess = Boolean(
    user &&
      user.emailVerified &&
      (user.email === MASTER_ADMIN_EMAIL || hasAdminDoc)
  );

  // 1. Auth state listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (!u) {
        setHasAdminDoc(false);
        setMyProfile(null);
        setProfileChecked(false);
        setTopicProgress({});
        setPlayers([]);
        setColleges([]);
        setScreen((prev) => (prev === 'ADMIN' || prev === 'INSTRUCTOR' ? prev : 'TITLE'));
      }
    });
    return () => unsub();
  }, []);

  // 2. Real-time listeners (Admin check, Colleges, Profile, Progress, Leaderboard)
  useEffect(() => {
    if (!authReady || !user) return;

    const unsubAdmin = onSnapshot(
      doc(db, 'admins', user.uid),
      (snap) => {
        setHasAdminDoc(snap.exists());
      },
      () => {
        setHasAdminDoc(false);
      }
    );

    const collegesQuery = query(
      collection(db, 'colleges'),
      where('active', 'in', [true, false])
    );
    const unsubColleges = onSnapshot(
      collegesQuery,
      (snap) => {
        const list: College[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as College);
        });
        list.sort((a, b) => a.name.localeCompare(b.name));
        setColleges(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'colleges');
      }
    );

    const playerDocPath = `players/${user.uid}`;
    const unsubProfile = onSnapshot(
      doc(db, 'players', user.uid),
      (snap) => {
        if (snap.exists()) {
          setMyProfile(snap.data() as PlayerPublicProfile);
          setScreen((prev) => (prev === 'SELFIE_REGISTER' ? 'HUB' : prev));
        } else {
          setMyProfile(null);
        }
        setProfileChecked(true);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, playerDocPath);
      }
    );

    const progressPath = `players/${user.uid}/topicProgress`;
    const progressQuery = query(
      collection(db, 'players', user.uid, 'topicProgress'),
      where('uid', '==', user.uid)
    );
    const unsubProgress = onSnapshot(
      progressQuery,
      (snap) => {
        const map: Record<string, TopicProgressRecord> = {};
        snap.forEach((docSnap) => {
          map[docSnap.id] = docSnap.data() as TopicProgressRecord;
        });
        setTopicProgress(map);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, progressPath);
      }
    );

    const playersQuery = query(
      collection(db, 'players'),
      where('totalScore', '>=', 0),
      orderBy('totalScore', 'desc')
    );
    const unsubLeaderboard = onSnapshot(
      playersQuery,
      (snap) => {
        const list: PlayerPublicProfile[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as PlayerPublicProfile);
        });
        setPlayers(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'players');
      }
    );

    return () => {
      unsubAdmin();
      unsubColleges();
      unsubProfile();
      unsubProgress();
      unsubLeaderboard();
    };
  }, [authReady, user]);

  // Redirect signed-in trainee without profile to mandatory live selfie registration
  useEffect(() => {
    if (
      authReady &&
      user &&
      profileChecked &&
      !myProfile &&
      screen !== 'SELFIE_REGISTER' &&
      screen !== 'ADMIN' &&
      screen !== 'INSTRUCTOR'
    ) {
      setScreen('SELFIE_REGISTER');
    }
  }, [authReady, user, profileChecked, myProfile, screen]);

  const handleStartOrSignIn = async (): Promise<void> => {
    sound.playClick();
    setAuthError('');

    if (user) {
      if (myProfile) {
        setScreen('HUB');
      } else {
        setScreen('SELFIE_REGISTER');
      }
      return;
    }

    setSigningIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal log masuk dengan Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Log masuk gagal. Sila benarkan tetingkap pop-up dan cuba semula.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleVerifyGoogleAdmin = async (): Promise<void> => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  };

  // Keyboard Enter/Space on Title Screen
  useEffect(() => {
    if (screen !== 'TITLE' || showStaffModal) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        void handleStartOrSignIn();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleSignOut = async (): Promise<void> => {
    sound.playClick();
    await signOut(auth);
    setScreen('TITLE');
  };

  const handleOpenAdminGate = (): void => {
    sound.playClick();
    if (adminToken) {
      setScreen('ADMIN');
      return;
    }
    setStaffModalTab('admin');
    setShowStaffModal(true);
  };

  const handleOpenInstructorGate = (): void => {
    sound.playClick();
    if (instructorToken && instructorSession) {
      setScreen('INSTRUCTOR');
      return;
    }
    setStaffModalTab('instructor');
    setShowStaffModal(true);
  };

  const handleLaunchActivity = (activity: WorkActivity): void => {
    sound.playClick();
    setActiveActivity(activity);
    setScreen('PLAYING');
  };

  const handleQuizComplete = async (result: {
    activity: WorkActivity;
    score: number;
    accuracy: number;
    passed: boolean;
    maxStreak: number;
    correctCount: number;
  }): Promise<void> => {
    if (!user || !myProfile) return;

    const { activity, score, accuracy, passed, maxStreak } = result;
    const prevRec = topicProgress[activity.id];
    const newBestScore = Math.min(10000, Math.max(prevRec?.bestScore || 0, score));
    const newBestAccuracy = Math.max(prevRec?.bestAccuracy || 0, accuracy);
    const newPassed = Boolean(prevRec?.passed || passed);
    const newAttempts = (prevRec?.attempts || 0) + 1;

    const nextProgressMap: Record<string, TopicProgressRecord> = {
      ...topicProgress,
      [activity.id]: {
        uid: user.uid,
        topicId: activity.id,
        cuId: activity.cuId,
        bestScore: newBestScore,
        bestAccuracy: newBestAccuracy,
        passed: newPassed,
        attempts: newAttempts,
        updatedAt: myProfile.updatedAt,
      },
    };

    const completedTopics = ALL_WORK_ACTIVITIES.filter(
      (wa) => nextProgressMap[wa.id]?.passed
    ).map((wa) => wa.id);

    const completedCUs = COMPETENCY_UNITS.filter((cu) =>
      cu.workActivities.every((wa) => completedTopics.includes(wa.id))
    ).map((cu) => cu.id);

    const finalRecord = nextProgressMap[FINAL_CHALLENGE_ID];
    const finalCompleted = Boolean(myProfile.finalCompleted || finalRecord?.passed);
    const finalScore = Math.min(
      BLUEPRINT_LIMITS.maxFinalScore,
      Math.max(myProfile.finalScore || 0, finalRecord?.bestScore || 0)
    );

    const totalScoreRaw = Object.values(nextProgressMap).reduce(
      (sum, rec) => sum + (rec.bestScore || 0),
      0
    );
    const totalScore = Math.min(BLUEPRINT_LIMITS.maxTotalScore, totalScoreRaw);
    const bestStreak = Math.min(100, Math.max(myProfile.bestStreak || 0, maxStreak));

    try {
      const batch = writeBatch(db);
      const topicRef = doc(db, 'players', user.uid, 'topicProgress', activity.id);
      const playerRef = doc(db, 'players', user.uid);

      if (prevRec) {
        batch.update(topicRef, {
          bestScore: newBestScore,
          bestAccuracy: newBestAccuracy,
          passed: newPassed,
          attempts: newAttempts,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(topicRef, {
          uid: user.uid,
          topicId: activity.id,
          cuId: activity.cuId,
          bestScore: newBestScore,
          bestAccuracy: newBestAccuracy,
          passed: newPassed,
          attempts: 1,
          updatedAt: serverTimestamp(),
        });
      }

      batch.update(playerRef, {
        totalScore,
        completedTopicsCount: completedTopics.length,
        completedCUsCount: completedCUs.length,
        finalCompleted,
        finalScore,
        bestStreak,
        completedTopics,
        completedCUs,
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `players/${user.uid}`);
    }
  };

  const completedTopicsSet = useMemo(
    () => new Set(myProfile?.completedTopics || []),
    [myProfile]
  );

  const isFinalUnlocked =
    (myProfile?.completedTopicsCount || 0) >= ALL_WORK_ACTIVITIES.length &&
    (myProfile?.completedCUsCount || 0) >= COMPETENCY_UNITS.length;

  const activeCU =
    COMPETENCY_UNITS.find((c) => c.id === selectedCUId) || COMPETENCY_UNITS[0];

  // SCREEN: MASTER ADMIN CONSOLE
  if (screen === 'ADMIN' && adminToken) {
    return (
      <MasterAdminPanel
        adminToken={adminToken}
        adminId={adminId}
        firebaseAdminUid={user?.uid || null}
        hasFirebaseAdminAccess={hasFirebaseAdminAccess}
        colleges={colleges}
        players={players}
        onVerifyGoogleAdmin={handleVerifyGoogleAdmin}
        onLogoutAdmin={() => {
          setAdminToken(null);
          setScreen(myProfile ? 'HUB' : 'TITLE');
        }}
        onBack={() => {
          if (myProfile) {
            setScreen('HUB');
          } else {
            setScreen('TITLE');
          }
        }}
      />
    );
  }

  // SCREEN: INSTRUCTOR PORTAL
  if (screen === 'INSTRUCTOR' && instructorToken && instructorSession) {
    return (
      <InstructorPanel
        session={instructorSession}
        players={players}
        hasFirebaseUser={Boolean(user)}
        onConnectGoogle={handleVerifyGoogleAdmin}
        onSignOutInstructor={() => {
          setInstructorToken(null);
          setInstructorSession(null);
          setScreen(myProfile ? 'HUB' : 'TITLE');
        }}
        onBack={() => setScreen(myProfile ? 'HUB' : 'TITLE')}
      />
    );
  }

  // SCREEN 1: TITLE SCREEN
  if (screen === 'TITLE') {
    return (
      <div className="relative min-h-screen bg-[#090E1A] text-slate-100 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0">
          <img
            src={HERO_ARENA_IMAGE}
            alt="Meja kerja elektrik satu fasa Tahap 2"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A] via-[#090E1A]/85 to-[#090E1A]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A] via-transparent to-[#090E1A]/70" />
        </div>

        <div className="relative z-10 px-6 md:px-12 pt-6 flex items-center justify-between gap-4">
          <div className="font-mono-tech text-xs text-amber-400 tracking-wide">
            NOSS F432-005-2:2019 · TAHAP 2
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenInstructorGate}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700/70 hover:border-sky-400 text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <KeyRound className="w-3.5 h-3.5 text-sky-400" />
              <span>Pengajar</span>
            </button>
            <button
              type="button"
              onClick={handleOpenAdminGate}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition-colors whitespace-nowrap shrink-0"
            >
              <Settings className="w-4 h-4" />
              <span>Master Admin</span>
            </button>
            <button
              type="button"
              onClick={() => setMuted(sound.toggleMute())}
              aria-label={muted ? 'Aktifkan bunyi' : 'Senyapkan bunyi'}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-slate-200 hover:border-amber-400 transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <svg
              viewBox="0 0 460 110"
              className="w-full max-w-md h-auto"
              role="img"
              aria-label="VoltMaster Tahap 2"
            >
              <g>
                <rect x="0" y="14" width="54" height="54" rx="12" fill="#F59E0B" />
                <path d="M 31 23 L 17 44 H 27 L 23 59 L 38 38 H 28 Z" fill="#090E1A" />
                <text
                  x="70"
                  y="44"
                  fill="#F8FAFC"
                  fontSize="36"
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                  letterSpacing="-0.5"
                >
                  VoltMaster
                </text>
                <text
                  x="72"
                  y="68"
                  fill="#F59E0B"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ELEKTRIK FASA TUNGGAL · F432-005-2
                </text>
              </g>
            </svg>

            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-50 leading-tight text-balance">
              Kuasai Semua Unit Kompetensi Tahap 2 Melalui Cabaran Kuiz Interaktif
            </h1>

            <p className="text-base text-slate-300 max-w-xl leading-relaxed">
              Lulus kesemua 13 tajuk Aktiviti Kerja merangkumi CU 01 hingga CU 04 untuk membuka Cabaran Akhir Bersepadu, serta bersaing secara sihat di papan pendahulu mengikut kolej masing-masing.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                disabled={!authReady || signingIn}
                onClick={() => void handleStartOrSignIn()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-400 text-slate-950 font-bold text-base transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {signingIn
                    ? 'Menghubungkan Akaun...'
                    : user && myProfile
                    ? 'Masuk Arena Latihan'
                    : 'Mula Cabaran (Log Masuk)'}
                </span>
              </button>

              {user && (
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="px-4 py-3 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Tukar Akaun
                </button>
              )}
            </div>

            {authError && (
              <p className="text-xs text-red-400 font-medium">{authError}</p>
            )}
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-[#111827]/90 border border-slate-700/70 rounded-2xl p-6 space-y-4">
              <div className="text-xs font-semibold text-amber-400">
                Struktur Tahap 2 · F432-005-2
              </div>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span>CU 01 · Lukisan Satu Fasa</span>
                  <span className="font-mono-tech text-xs text-slate-400">4 Tajuk WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span>CU 02 · Pendawaian Satu Fasa</span>
                  <span className="font-mono-tech text-xs text-slate-400">3 Tajuk WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span>CU 03 · Penyelenggaraan Sistem</span>
                  <span className="font-mono-tech text-xs text-slate-400">3 Tajuk WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span>CU 04 · Motor & Kawalan Motor</span>
                  <span className="font-mono-tech text-xs text-slate-400">3 Tajuk WA</span>
                </div>
                <div className="flex items-center justify-between text-emerald-400 font-semibold">
                  <span>Cabaran Akhir Bersepadu</span>
                  <span className="font-mono-tech text-xs">12 Soalan Master</span>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pengesahan swafoto kamera langsung & pemilihan kolej wajib semasa daftar.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-6 md:px-12 pb-6 text-xs text-slate-400 font-mono-tech">
          Tekan Enter Mula · 1–4 Pilih Jawapan · M Bunyi · Swafoto Kamera Langsung Diperlukan
        </div>

        {showStaffModal && (
          <StaffLoginModal
            initialTab={staffModalTab}
            onClose={() => setShowStaffModal(false)}
            onAdminAuthenticated={(token, id) => {
              setAdminToken(token);
              setAdminId(id);
              setShowStaffModal(false);
              setScreen('ADMIN');
            }}
            onInstructorAuthenticated={(token, session) => {
              setInstructorToken(token);
              setInstructorSession(session);
              setShowStaffModal(false);
              setScreen('INSTRUCTOR');
            }}
          />
        )}
      </div>
    );
  }

  // SCREEN 2: MANDATORY LIVE CAMERA SELFIE & COLLEGE REGISTRATION
  if (screen === 'SELFIE_REGISTER' && user) {
    return (
      <>
        <LiveSelfieRegistration
          user={user}
          colleges={colleges}
          isMasterAdmin={hasFirebaseAdminAccess}
          onOpenAdmin={handleOpenAdminGate}
          onRegistered={() => setScreen('HUB')}
          onCancelSignOut={() => void handleSignOut()}
        />
        {showStaffModal && (
          <StaffLoginModal
            initialTab={staffModalTab}
            onClose={() => setShowStaffModal(false)}
            onAdminAuthenticated={(token, id) => {
              setAdminToken(token);
              setAdminId(id);
              setShowStaffModal(false);
              setScreen('ADMIN');
            }}
            onInstructorAuthenticated={(token, session) => {
              setInstructorToken(token);
              setInstructorSession(session);
              setShowStaffModal(false);
              setScreen('INSTRUCTOR');
            }}
          />
        )}
      </>
    );
  }

  // SCREEN 3: ACTIVE QUIZ GAMEPLAY
  if (screen === 'PLAYING' && activeActivity) {
    return (
      <QuizArena
        activity={activeActivity}
        isFinal={activeActivity.id === FINAL_CHALLENGE_ID}
        onComplete={handleQuizComplete}
        onExit={() => {
          setActiveActivity(null);
          setScreen('HUB');
        }}
      />
    );
  }

  // SCREEN 4: MAIN HUB
  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-[#0C1322] px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setScreen('TITLE')}
          className="text-lg font-bold tracking-tight text-slate-50 flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <Zap className="w-5 h-5 text-amber-400" />
          <span>VoltMaster F432-005-2</span>
        </button>

        <div className="hidden lg:flex items-center gap-4 text-xs text-slate-400">
          <span className="truncate max-w-[220px]">
            {myProfile?.collegeName || myProfile?.cohort || 'Tahap 2'}
          </span>
          {myProfile?.instructorName && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[180px]">
                Pengajar: {myProfile.instructorName}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="font-mono-tech text-amber-400 font-semibold tabular-nums">
            {myProfile?.completedTopicsCount || 0}/13 Tajuk Lulus
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleOpenAdminGate}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-500/50 hover:bg-amber-500/30 text-amber-300 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Master Admin</span>
          </button>

          {myProfile && (
            <div className="flex items-center gap-2.5 pr-1">
              <img
                src={myProfile.selfieDataUrl}
                alt={`Profil ${myProfile.displayName}`}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-amber-400/70"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-100 truncate max-w-[130px]">
                  {myProfile.displayName}
                </div>
                <div className="font-mono-tech text-[11px] text-amber-400 tabular-nums">
                  {myProfile.totalScore.toLocaleString()} mata
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMuted(sound.toggleMute())}
            aria-label={muted ? 'Aktifkan bunyi' : 'Senyapkan bunyi'}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Log Keluar</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Tajuk Lulus</div>
              <div className="font-mono-tech text-2xl font-bold text-slate-50 tabular-nums mt-1">
                {myProfile?.completedTopicsCount || 0} / 13
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">CU Selesai</div>
              <div className="font-mono-tech text-2xl font-bold text-amber-400 tabular-nums mt-1">
                {myProfile?.completedCUsCount || 0} / 4
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Kombo Tertinggi</div>
              <div className="font-mono-tech text-2xl font-bold text-sky-400 tabular-nums mt-1">
                {myProfile?.bestStreak || 0}x
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Status Tahap 2</div>
              <div className="text-sm font-bold mt-2 flex items-center gap-1.5">
                {myProfile?.finalCompleted ? (
                  <span className="text-emerald-400 inline-flex items-center gap-1">
                    <Crown className="w-4 h-4" />
                    Tamat Tahap 2
                  </span>
                ) : (
                  <span className="text-slate-300">Dalam Latihan</span>
                )}
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-50">
                Unit Kompetensi (CU 01 – CU 04)
              </h1>
              <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                Pilih CU dan selesaikan semua tajuk Aktiviti Kerja (≥ 80% setiap tajuk).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPETENCY_UNITS.map((cu) => {
                const passedInCU = cu.workActivities.filter((wa) =>
                  completedTopicsSet.has(wa.id)
                ).length;
                const isCuDone = passedInCU === cu.workActivities.length;
                const isSelected = cu.id === activeCU.id;

                return (
                  <button
                    key={cu.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSelectedCUId(cu.id);
                    }}
                    className={`text-left p-4 rounded-2xl border transition-all duration-150 flex items-center gap-4 ${
                      isSelected
                        ? 'bg-[#152036] border-amber-500/70'
                        : 'bg-[#111827] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={cu.emblemImage}
                      alt={cu.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0 bg-slate-900"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono-tech font-bold text-amber-400">
                          {cu.code}
                        </span>
                        {isCuDone ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Selesai
                          </span>
                        ) : (
                          <span className="font-mono-tech text-slate-400 tabular-nums">
                            {passedInCU}/{cu.workActivities.length} Tajuk
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-50 truncate">
                        {cu.title}
                      </h3>
                      <p className="text-xs text-slate-400 truncate">{cu.englishTitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <div className="font-mono-tech text-xs text-amber-400">
                  {activeCU.nossCode}
                </div>
                <h2 className="text-xl font-bold text-slate-50 mt-0.5">
                  {activeCU.code}: {activeCU.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {activeCU.summary}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {activeCU.workActivities.map((wa) => {
                const progress = topicProgress[wa.id];
                const isPassed = Boolean(progress?.passed);

                return (
                  <div
                    key={wa.id}
                    className="p-4 rounded-xl bg-[#0C1322] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-tech font-bold text-sky-400">
                          {wa.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-400">
                          {wa.questions.length} Cabaran Kuiz
                        </span>
                        {progress && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tech text-slate-300 tabular-nums">
                              Rekod: {progress.bestAccuracy}% ({progress.bestScore} mata)
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {wa.title}
                      </h3>
                      <p className="text-xs text-slate-400">{wa.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {isPassed && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          Lulus
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleLaunchActivity(wa)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                          isPassed
                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-100'
                            : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        }`}
                      >
                        <span>{isPassed ? 'Ulang Kaji' : 'Mula Tajuk'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            className={`rounded-2xl border p-5 md:p-6 flex flex-col sm:flex-row items-center gap-5 ${
              isFinalUnlocked
                ? 'bg-gradient-to-br from-[#192338] to-[#111827] border-amber-500/60'
                : 'bg-[#0E1525] border-slate-800/90'
            }`}
          >
            <img
              src={FINAL_CREST_IMAGE}
              alt="Lencana Cabaran Akhir F432-005-2"
              referrerPolicy="no-referrer"
              className={`w-24 h-24 rounded-2xl object-cover border shrink-0 ${
                isFinalUnlocked ? 'border-amber-400/70' : 'border-slate-700 opacity-60 grayscale'
              }`}
            />

            <div className="flex-1 space-y-1.5 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold">
                {isFinalUnlocked ? (
                  <span className="text-amber-400 inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    Cabaran Akhir Tahap 2 Dibuka
                  </span>
                ) : (
                  <span className="text-slate-400 inline-flex items-center gap-1.5">
                    <Lock className="w-4 h-4" />
                    Terkunci ({myProfile?.completedTopicsCount || 0}/13 Tajuk Selesai)
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold text-slate-50">
                {FINAL_CHALLENGE.title}
              </h2>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                {isFinalUnlocked
                  ? 'Gabungan 12 soalan teknikal tahap tinggi merentas semua CU 01–CU 04. Capai ≥ 75% untuk diiktiraf Tamat Tahap 2 pada papan pendahulu!'
                  : 'Anda wajib melepasi kesemua 13 tajuk Aktiviti Kerja di dalam CU 01, CU 02, CU 03, dan CU 04 terlebih dahulu sebelum menyahut Cabaran Akhir ini.'}
              </p>

              {myProfile?.finalCompleted && (
                <div className="text-xs font-semibold text-emerald-400 pt-1">
                  Keputusan Terbaik Cabaran Akhir: {myProfile.finalScore.toLocaleString()} mata
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!isFinalUnlocked}
              onClick={() => handleLaunchActivity(FINAL_CHALLENGE)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {isFinalUnlocked ? (
                <>
                  <Crown className="w-4 h-4" />
                  <span>{myProfile?.finalCompleted ? 'Ulang Cabaran Akhir' : 'Mula Cabaran Akhir'}</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Belum Dibuka</span>
                </>
              )}
            </button>
          </section>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-6">
          <LeaderboardPanel
            players={players}
            colleges={colleges}
            currentUid={user?.uid || ''}
            myCollegeId={myProfile?.collegeId}
          />
        </div>
      </main>

      {showStaffModal && (
        <StaffLoginModal
          initialTab={staffModalTab}
          onClose={() => setShowStaffModal(false)}
          onAdminAuthenticated={(token, id) => {
            setAdminToken(token);
            setAdminId(id);
            setShowStaffModal(false);
            setScreen('ADMIN');
          }}
          onInstructorAuthenticated={(token, session) => {
            setInstructorToken(token);
            setInstructorSession(session);
            setShowStaffModal(false);
            setScreen('INSTRUCTOR');
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
