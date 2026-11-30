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
  ALL_COMPETENCY_UNITS,
  ALL_FINAL_CHALLENGES,
  ALL_WORK_ACTIVITIES_ALL_LEVELS,
  FINAL_CHALLENGE_BY_ID,
  FINAL_CREST_IMAGE,
  HERO_ARENA_IMAGE,
  LEARNING_LEVELS,
} from './data/curriculum';
import {
  AppScreen,
  BLUEPRINT_LIMITS,
  College,
  LevelId,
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

function MainApp() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [signingIn, setSigningIn] = useState<boolean>(false);

  // Master Admin session kept strictly in JS/React memory (never localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminId, setAdminId] = useState<string>(MASTER_ADMIN_ID_DEFAULT);
  const [showStaffModal, setShowStaffModal] = useState<boolean>(false);

  const [hasAdminDoc, setHasAdminDoc] = useState<boolean>(false);
  const [colleges, setColleges] = useState<College[]>([]);
  const [players, setPlayers] = useState<PlayerPublicProfile[]>([]);
  const [myProfile, setMyProfile] = useState<PlayerPublicProfile | null>(null);
  const [profileChecked, setProfileChecked] = useState<boolean>(false);
  const [topicProgress, setTopicProgress] = useState<Record<string, TopicProgressRecord>>({});

  const [screen, setScreen] = useState<AppScreen>('TITLE');
  const [selectedLevelId, setSelectedLevelId] = useState<LevelId>('T2');
  const [activeActivity, setActiveActivity] = useState<WorkActivity | null>(null);
  const [activeActivityLevelId, setActiveActivityLevelId] = useState<LevelId>('T2');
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
        setScreen((prev) => (prev === 'ADMIN' ? prev : 'TITLE'));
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
      screen !== 'ADMIN'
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
    setShowStaffModal(true);
  };

  const handleLaunchActivity = (activity: WorkActivity, levelId: LevelId): void => {
    sound.playClick();
    setActiveActivity(activity);
    setActiveActivityLevelId(levelId);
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

    const completedTopics = ALL_WORK_ACTIVITIES_ALL_LEVELS.filter(
      (wa) => nextProgressMap[wa.id]?.passed
    ).map((wa) => wa.id);

    const completedCUs = ALL_COMPETENCY_UNITS.filter((cu) =>
      cu.workActivities.every((wa) => completedTopics.includes(wa.id))
    ).map((cu) => cu.id);

    const completedLevels = LEARNING_LEVELS.filter(
      (lvl) =>
        Boolean(nextProgressMap[lvl.finalChallenge.id]?.passed) ||
        (lvl.id === 'T2' &&
          Boolean(myProfile.finalCompleted) &&
          (!myProfile.completedLevels || myProfile.completedLevels.includes('T2')))
    ).map((lvl) => lvl.id);

    const finalCompleted = completedLevels.length > 0 || Boolean(myProfile.finalCompleted);
    const finalScoreRaw = ALL_FINAL_CHALLENGES.reduce(
      (sum, fc) => sum + (nextProgressMap[fc.id]?.bestScore || 0),
      0
    );
    const finalScore = Math.min(
      BLUEPRINT_LIMITS.maxFinalScore,
      Math.max(myProfile.finalScore || 0, finalScoreRaw)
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
        completedLevels,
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

  const activeLevel =
    LEARNING_LEVELS.find((lvl) => lvl.id === selectedLevelId) || LEARNING_LEVELS[0];

  const activeLevelWorkActivities = useMemo(
    () => activeLevel.competencyUnits.flatMap((cu) => cu.workActivities),
    [activeLevel]
  );

  const activeLevelPassedTopicsCount = useMemo(
    () => activeLevelWorkActivities.filter((wa) => completedTopicsSet.has(wa.id)).length,
    [activeLevelWorkActivities, completedTopicsSet]
  );

  const activeLevelPassedCUsCount = useMemo(
    () =>
      activeLevel.competencyUnits.filter((cu) =>
        cu.workActivities.every((wa) => completedTopicsSet.has(wa.id))
      ).length,
    [activeLevel, completedTopicsSet]
  );

  const isActiveLevelFinalUnlocked =
    activeLevelPassedTopicsCount >= activeLevelWorkActivities.length &&
    activeLevelPassedCUsCount >= activeLevel.competencyUnits.length;

  const isActiveLevelFinalCompleted = Boolean(
    topicProgress[activeLevel.finalChallenge.id]?.passed ||
      myProfile?.completedLevels?.includes(activeLevel.id) ||
      (activeLevel.id === 'T2' &&
        myProfile?.finalCompleted &&
        (!myProfile.completedLevels || myProfile.completedLevels.includes('T2')))
  );

  const activeLevelFinalBestScore =
    topicProgress[activeLevel.finalChallenge.id]?.bestScore ||
    (activeLevel.id === 'T2' && !myProfile?.completedLevels ? myProfile?.finalScore || 0 : 0);

  const activeCU =
    activeLevel.competencyUnits.find((c) => c.id === selectedCUId) ||
    activeLevel.competencyUnits[0];

  // SCREEN: MASTER ADMIN CONSOLE
  if (screen === 'ADMIN' && adminToken) {
    return (
      <MasterAdminPanel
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
            NOSS ELEKTRIK · TAHAP 2, 3, 4 &amp; 5
          </div>
          <div className="flex items-center gap-2">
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
              aria-label="VoltMaster Tahap 2, 3, 4 dan 5"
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
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  NOSS ELEKTRIK · TAHAP 2 · 3 · 4 · 5
                </text>
              </g>
            </svg>

            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-50 leading-tight text-balance">
              Kuasai Kompetensi Elektrik Tahap 2, 3, 4 &amp; 5 Melalui Cabaran Interaktif
            </h1>

            <p className="text-base text-slate-300 max-w-xl leading-relaxed">
              Disusun mengikut tajuk CU rasmi NOSS F432-005: Satu Fasa (Tahap 2), Tiga Fasa (Tahap 3), Elektrik Voltan Rendah (Tahap 4) serta Agihan &amp; Penjanaan Tenaga LV (Tahap 5).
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
                Laluan Kompetensi · 4 Tahap NOSS (29 CU · 94 Tajuk)
              </div>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <div className="font-semibold text-slate-100">Tahap 2 · F432-005-2</div>
                    <div className="text-xs text-slate-400">Elektrik Satu Fasa · 4 Core</div>
                  </div>
                  <span className="font-mono-tech text-xs text-amber-400">4 CU · 13 WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <div className="font-semibold text-slate-100">Tahap 3 · F432-005-3</div>
                    <div className="text-xs text-slate-400">Elektrik Tiga Fasa · 7 Core</div>
                  </div>
                  <span className="font-mono-tech text-xs text-sky-400">7 CU · 24 WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <div className="font-semibold text-slate-100">Tahap 4 · F432-005-4</div>
                    <div className="text-xs text-slate-400">Elektrik Voltan Rendah · 9 Core + 1 Elektif</div>
                  </div>
                  <span className="font-mono-tech text-xs text-emerald-400">10 CU · 30 WA</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <div className="font-semibold text-slate-100">Tahap 5 · F432-005-5</div>
                    <div className="text-xs text-slate-400">Agihan &amp; Penjanaan LV · 7 Core + 1 Elektif</div>
                  </div>
                  <span className="font-mono-tech text-xs text-violet-400">8 CU · 27 WA</span>
                </div>
                <div className="flex items-center justify-between text-emerald-400 font-semibold pt-0.5">
                  <span>Cabaran Akhir Bersepadu</span>
                  <span className="font-mono-tech text-xs">4 Peperiksaan Master</span>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pengesahan swafoto kamera langsung &amp; pemilihan kolej wajib semasa daftar.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-6 md:px-12 pb-6 text-xs text-slate-400 font-mono-tech">
          Tekan Enter Mula · 1–4 Pilih Jawapan · M Bunyi · Swafoto Kamera Langsung Diperlukan
        </div>

        {showStaffModal && (
          <StaffLoginModal
            onClose={() => setShowStaffModal(false)}
            onAdminAuthenticated={(token, id) => {
              setAdminToken(token);
              setAdminId(id);
              setShowStaffModal(false);
              setScreen('ADMIN');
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
            onClose={() => setShowStaffModal(false)}
            onAdminAuthenticated={(token, id) => {
              setAdminToken(token);
              setAdminId(id);
              setShowStaffModal(false);
              setScreen('ADMIN');
            }}
          />
        )}
      </>
    );
  }

  // SCREEN 3: ACTIVE QUIZ GAMEPLAY
  if (screen === 'PLAYING' && activeActivity) {
    const activeQuizLevel =
      LEARNING_LEVELS.find((lvl) => lvl.id === activeActivityLevelId) || LEARNING_LEVELS[0];
    return (
      <QuizArena
        activity={activeActivity}
        isFinal={Boolean(FINAL_CHALLENGE_BY_ID[activeActivity.id])}
        levelLabel={activeQuizLevel.shortLabel}
        systemLabel={activeQuizLevel.voltageSystemLabel}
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
          <span>VoltMaster · Tahap 2, 3, 4 &amp; 5</span>
        </button>

        <div className="hidden lg:flex items-center gap-4 text-xs text-slate-400">
          <span className="truncate max-w-[220px]">
            {myProfile?.collegeName || myProfile?.cohort || activeLevel.shortLabel}
          </span>
          {(myProfile?.className || myProfile?.instructorName) && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[180px]">
                {myProfile.className
                  ? `Kelas: ${myProfile.className}`
                  : `Pengajar: ${myProfile.instructorName}`}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="font-mono-tech text-amber-400 font-semibold tabular-nums">
            {myProfile?.completedTopicsCount || 0}/{ALL_WORK_ACTIVITIES_ALL_LEVELS.length} Tajuk Lulus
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
          {/* Segmented Level Selector (Tahap 2 / Tahap 3 / Tahap 4 / Tahap 5) */}
          <section aria-label="Pemilihan Tahap NOSS" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {LEARNING_LEVELS.map((lvl) => {
              const lvlWAs = lvl.competencyUnits.flatMap((cu) => cu.workActivities);
              const lvlPassed = lvlWAs.filter((wa) => completedTopicsSet.has(wa.id)).length;
              const lvlFinalDone = Boolean(
                topicProgress[lvl.finalChallenge.id]?.passed ||
                  myProfile?.completedLevels?.includes(lvl.id) ||
                  (lvl.id === 'T2' &&
                    myProfile?.finalCompleted &&
                    (!myProfile.completedLevels || myProfile.completedLevels.includes('T2')))
              );
              const isLvlActive = lvl.id === activeLevel.id;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedLevelId(lvl.id);
                    setSelectedCUId(lvl.competencyUnits[0].id);
                  }}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-150 ${
                    isLvlActive
                      ? 'bg-[#152036] border-amber-500 text-slate-50'
                      : 'bg-[#111827] border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono-tech font-bold ${
                        isLvlActive ? 'text-amber-400' : 'text-slate-400'
                      }`}
                    >
                      {lvl.shortLabel.toUpperCase()}
                    </span>
                    {lvlFinalDone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                        <Crown className="w-3.5 h-3.5" />
                        Tamat
                      </span>
                    ) : (
                      <span className="font-mono-tech text-slate-400 tabular-nums">
                        {lvlPassed}/{lvlWAs.length} WA
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold mt-1 truncate">
                    {lvl.id === 'T2'
                      ? 'Satu Fasa'
                      : lvl.id === 'T3'
                      ? 'Tiga Fasa'
                      : lvl.id === 'T4'
                      ? 'Elektrik Voltan Rendah'
                      : 'Agihan & Penjanaan LV'}
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-400 truncate mt-0.5">
                    {lvl.nossCode} · {lvl.competencyUnits.length} CU
                  </div>
                </button>
              );
            })}
          </section>

          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Tajuk {activeLevel.shortLabel}</div>
              <div className="font-mono-tech text-2xl font-bold text-slate-50 tabular-nums mt-1">
                {activeLevelPassedTopicsCount} / {activeLevelWorkActivities.length}
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">CU {activeLevel.shortLabel}</div>
              <div className="font-mono-tech text-2xl font-bold text-amber-400 tabular-nums mt-1">
                {activeLevelPassedCUsCount} / {activeLevel.competencyUnits.length}
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Kombo Tertinggi</div>
              <div className="font-mono-tech text-2xl font-bold text-sky-400 tabular-nums mt-1">
                {myProfile?.bestStreak || 0}x
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400">Status {activeLevel.shortLabel}</div>
              <div className="text-sm font-bold mt-2 flex items-center gap-1.5">
                {isActiveLevelFinalCompleted ? (
                  <span className="text-emerald-400 inline-flex items-center gap-1">
                    <Crown className="w-4 h-4" />
                    Tamat {activeLevel.shortLabel}
                  </span>
                ) : (
                  <span className="text-slate-300">Dalam Latihan</span>
                )}
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="font-mono-tech text-xs text-amber-400">
                  {activeLevel.nossCode} · {activeLevel.voltageSystemLabel}
                </div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-50 mt-0.5">
                  {activeLevel.shortLabel}: {activeLevel.title}
                </h1>
                <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                  Pilih CU dan selesaikan semua tajuk Aktiviti Kerja (≥ 80% setiap tajuk).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeLevel.competencyUnits.map((cu) => {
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
                          {cu.competencyCategory === 'Elektif' ? ' · ELEKTIF' : ' · CORE'}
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
                        onClick={() => handleLaunchActivity(wa, activeLevel.id)}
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
              isActiveLevelFinalUnlocked
                ? 'bg-gradient-to-br from-[#192338] to-[#111827] border-amber-500/60'
                : 'bg-[#0E1525] border-slate-800/90'
            }`}
          >
            <img
              src={FINAL_CREST_IMAGE}
              alt={`Lencana Cabaran Akhir ${activeLevel.shortLabel}`}
              referrerPolicy="no-referrer"
              className={`w-24 h-24 rounded-2xl object-cover border shrink-0 ${
                isActiveLevelFinalUnlocked ? 'border-amber-400/70' : 'border-slate-700 opacity-60 grayscale'
              }`}
            />

            <div className="flex-1 space-y-1.5 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold">
                {isActiveLevelFinalUnlocked ? (
                  <span className="text-amber-400 inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    Cabaran Akhir {activeLevel.shortLabel} Dibuka
                  </span>
                ) : (
                  <span className="text-slate-400 inline-flex items-center gap-1.5">
                    <Lock className="w-4 h-4" />
                    Terkunci ({activeLevelPassedTopicsCount}/{activeLevelWorkActivities.length} Tajuk Selesai)
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold text-slate-50">
                {activeLevel.finalChallenge.title}
              </h2>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                {isActiveLevelFinalUnlocked
                  ? `Gabungan ${activeLevel.finalChallenge.questions.length} soalan teknikal tahap tinggi merentas kesemua ${activeLevel.competencyUnits.length} Unit Kompetensi (${activeLevel.shortLabel}). Capai ≥ 75% untuk diiktiraf Tamat ${activeLevel.shortLabel} pada papan pendahulu!`
                  : `Anda wajib melepasi kesemua ${activeLevelWorkActivities.length} tajuk Aktiviti Kerja bagi ${activeLevel.shortLabel} merentas ${activeLevel.competencyUnits.length} Unit Kompetensi terlebih dahulu sebelum menyahut Cabaran Akhir ini.`}
              </p>

              {isActiveLevelFinalCompleted && activeLevelFinalBestScore > 0 && (
                <div className="text-xs font-semibold text-emerald-400 pt-1">
                  Keputusan Terbaik Cabaran Akhir {activeLevel.shortLabel}:{' '}
                  {activeLevelFinalBestScore.toLocaleString()} mata
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!isActiveLevelFinalUnlocked}
              onClick={() => handleLaunchActivity(activeLevel.finalChallenge, activeLevel.id)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {isActiveLevelFinalUnlocked ? (
                <>
                  <Crown className="w-4 h-4" />
                  <span>
                    {isActiveLevelFinalCompleted ? 'Ulang Cabaran Akhir' : 'Mula Cabaran Akhir'}
                  </span>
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
          onClose={() => setShowStaffModal(false)}
          onAdminAuthenticated={(token, id) => {
            setAdminToken(token);
            setAdminId(id);
            setShowStaffModal(false);
            setScreen('ADMIN');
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
