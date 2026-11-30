import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { QuizQuestion, WorkActivity } from '../types/game';
import { CircuitDiagram } from './CircuitDiagram';
import { sound } from '../lib/sound';

function shuffleQuestionsOptions(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.map((q) => {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const newCorrectIndex = indexed.findIndex((item) => item.isCorrect);
    return {
      ...q,
      options: [
        indexed[0].text,
        indexed[1].text,
        indexed[2].text,
        indexed[3].text,
      ],
      correctIndex: newCorrectIndex,
    };
  });
}

interface QuizArenaProps {
  activity: WorkActivity;
  isFinal: boolean;
  levelLabel?: string;
  systemLabel?: string;
  onComplete: (result: {
    activity: WorkActivity;
    score: number;
    accuracy: number;
    passed: boolean;
    maxStreak: number;
    correctCount: number;
  }) => Promise<void>;
  onExit: () => void;
}

const QUESTION_TIME_SEC = 25;

export const QuizArena: React.FC<QuizArenaProps> = ({
  activity,
  isFinal,
  levelLabel,
  systemLabel,
  onComplete,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(QUESTION_TIME_SEC);
  const [paused, setPaused] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(sound.isMuted());
  const [roundSeed, setRoundSeed] = useState<number>(0);

  const questions = useMemo(
    () => shuffleQuestionsOptions(activity.questions),
    [activity, roundSeed]
  );
  const currentQ = questions[currentIndex];
  const isAnswered = selectedOption !== null;

  // Countdown bonus timer per question
  useEffect(() => {
    if (paused || finished || isAnswered) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paused, finished, isAnswered]);

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (isAnswered || paused || finished) return;
      setSelectedOption(optionIdx);

      const isCorrect = optionIdx === currentQ.correctIndex;
      if (isCorrect) {
        const nextStreak = streak + 1;
        const speedBonus = Math.round((timeLeft / QUESTION_TIME_SEC) * 40);
        const streakBonus = (nextStreak - 1) * 20;
        const earned = currentQ.points + speedBonus + streakBonus;

        setScore((prev) => prev + earned);
        setStreak(nextStreak);
        setMaxStreak((prev) => Math.max(prev, nextStreak));
        setCorrectCount((prev) => prev + 1);
        sound.playCorrect(nextStreak);
      } else {
        setStreak(0);
        sound.playWrong();
      }
    },
    [isAnswered, paused, finished, currentQ, streak, timeLeft]
  );

  const handleNext = useCallback(async () => {
    if (!isAnswered || saving) return;
    sound.playClick();

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTimeLeft(QUESTION_TIME_SEC);
      return;
    }

    // End of round
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const passed = accuracy >= activity.passThresholdPercent;
    setFinished(true);
    if (passed) {
      sound.playVictory();
    }

    setSaving(true);
    try {
      await onComplete({
        activity,
        score,
        accuracy,
        passed,
        maxStreak,
        correctCount,
      });
    } finally {
      setSaving(false);
    }
  }, [
    isAnswered,
    saving,
    currentIndex,
    questions.length,
    correctCount,
    activity,
    score,
    maxStreak,
    onComplete,
  ]);

  const handleRetry = (): void => {
    sound.playClick();
    setRoundSeed((prev) => prev + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setTimeLeft(QUESTION_TIME_SEC);
    setPaused(false);
    setFinished(false);
  };

  // Keyboard shortcuts (1-4 select, Enter/Space next, M mute, Esc pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'm' || e.key === 'M') {
        setMuted(sound.toggleMute());
        return;
      }
      if (e.key === 'Escape' && !finished) {
        setPaused((prev) => !prev);
        return;
      }
      if (paused || finished) return;

      if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentQ.options.length) {
          handleSelectOption(idx);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        void handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paused, finished, isAnswered, currentQ, handleSelectOption, handleNext]);

  // Round Summary Modal View
  if (finished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const passed = accuracy >= activity.passThresholdPercent;

    return (
      <div className="min-h-screen bg-[#090E1A] text-slate-100 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-lg w-full bg-[#111827] border border-slate-700/80 rounded-2xl p-6 md:p-8 space-y-6 animate-rise">
          <div className="text-center space-y-2">
            <div
              className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center border ${
                passed
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-400'
              }`}
            >
              {passed ? <Award className="w-8 h-8" /> : <RotateCcw className="w-8 h-8" />}
            </div>

            <div className="text-xs text-slate-400">
              {levelLabel ? `${levelLabel} · ` : ''}
              {activity.cuId} · {activity.code}
            </div>
            <h2 className="text-2xl font-bold text-slate-50">
              {passed
                ? isFinal
                  ? `Tahniah! Lulus Cabaran Akhir ${levelLabel || ''}`.trim()
                  : 'Tahniah! Tajuk Diselesaikan'
                : 'Belum Mencapai Had Lulus'}
            </h2>
            <p className="text-sm text-slate-400">
              {passed
                ? 'Skor anda telah direkodkan secara langsung ke papan pendahulu masa nyata.'
                : `Anda memerlukan sekurang-kurangnya ${activity.passThresholdPercent}% jawapan tepat untuk melepasi tajuk ini.`}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#090E1A] border border-slate-800 rounded-xl p-4 text-center">
            <div>
              <div className="text-[11px] text-slate-400">Skor Pusingan</div>
              <div className="font-mono-tech text-xl font-bold text-amber-400 tabular-nums mt-0.5">
                {score.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Ketepatan</div>
              <div
                className={`font-mono-tech text-xl font-bold tabular-nums mt-0.5 ${
                  passed ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {accuracy}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Kombo Terbaik</div>
              <div className="font-mono-tech text-xl font-bold text-sky-400 tabular-nums mt-0.5">
                {maxStreak}x
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleRetry}
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Main Semula
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onExit();
              }}
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {saving ? 'Menyimpan...' : 'Kembali ke Peta CU'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      {/* Unobtrusive Top HUD */}
      <header className="border-b border-slate-800/90 bg-[#0C1322] px-4 md:px-6 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-mono-tech text-amber-400 font-semibold">
              {activity.cuId} · {activity.code}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activity.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <div className="text-xs text-slate-300 font-mono-tech tabular-nums">
            Soalan {currentIndex + 1}/{questions.length}
          </div>

          <div className="flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-sky-400 tabular-nums">
            <Flame className="w-4 h-4" />
            <span>{streak}x</span>
          </div>

          <div className="font-mono-tech text-sm font-bold text-amber-400 tabular-nums">
            {score.toLocaleString()} mata
          </div>

          <div className="flex items-center gap-2">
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
              onClick={() => setPaused(true)}
              aria-label="Jeda permainan"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <Pause className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Progress & Timer Bar */}
      <div className="w-full h-1.5 bg-slate-900 flex">
        <div
          className="h-full bg-amber-500 transition-transform duration-200 origin-left"
          style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Main Playfield (>85% Unobstructed Stage) */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Technical Diagram + Timer Bonus */}
          <div className="lg:col-span-5 space-y-4">
            <CircuitDiagram
              type={currentQ.diagramType}
              label={currentQ.diagramLabel}
              highlight={currentQ.diagramHighlight}
              systemLabel={systemLabel}
            />

            <div className="bg-[#111827] border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Bonus Pantas</span>
              </div>
              <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    timeLeft > 8 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${(timeLeft / QUESTION_TIME_SEC) * 100}%` }}
                />
              </div>
              <span className="font-mono-tech text-xs font-bold text-slate-200 tabular-nums w-8 text-right">
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Right: Question & 4 Interactive Choice Buttons */}
          <div className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-7 space-y-6">
            <div className="space-y-2">
              <div className="text-xs text-slate-400 font-mono-tech">
                NILAI ASAS: {currentQ.points} MATA · HAD LULUS: {activity.passThresholdPercent}%
              </div>
              <h1 className="text-lg md:text-xl font-bold text-slate-50 leading-snug text-balance">
                {currentQ.prompt}
              </h1>
            </div>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === currentQ.correctIndex;

                let btnStyle =
                  'bg-[#0C1322] border-slate-700/80 hover:border-amber-400/70 hover:bg-slate-800/70 text-slate-100';
                if (isAnswered) {
                  if (isCorrectOption) {
                    btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-100';
                  } else if (isSelected && !isCorrectOption) {
                    btnStyle = 'bg-red-500/15 border-red-500 text-red-100';
                  } else {
                    btnStyle = 'bg-[#090E1A] border-slate-800/70 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left transition-all duration-150 flex items-center gap-3.5 ${btnStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono-tech text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug flex-1">{opt}</span>
                    {isAnswered && isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrectOption && (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Technical Explanation & Next Action */}
            {isAnswered && (
              <div className="pt-4 border-t border-slate-800 space-y-4 animate-rise">
                <div className="p-4 rounded-xl bg-[#090E1A] border border-slate-800 space-y-1.5">
                  <div
                    className={`text-xs font-bold flex items-center gap-1.5 ${
                      selectedOption === currentQ.correctIndex
                        ? 'text-emerald-400'
                        : 'text-red-400'
                    }`}
                  >
                    {selectedOption === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Jawapan Tepat! Penjelasan Teknikal:</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Kurang Tepat. Penjelasan Teknikal:</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => void handleNext()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {currentIndex + 1 < questions.length
                        ? 'Soalan Seterusnya'
                        : 'Lihat Keputusan'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center text-xs text-slate-500 font-mono-tech">
          Kekunci 1–4 Pilih Jawapan · Enter Seterusnya · M Bunyi · Esc Jeda
        </div>
      </main>

      {/* Pause Modal */}
      {paused && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-[#111827] border border-slate-700 rounded-2xl p-6 space-y-4 text-center">
            <h2 className="text-xl font-bold text-slate-50">Permainan Dijeda</h2>
            <p className="text-xs text-slate-400">
              Kemajuan pusingan ini tidak akan disimpan sekiranya anda keluar sebelum selesai.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors"
              >
                Sambung Kuiz
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onExit();
                }}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-colors"
              >
                Keluar ke Peta CU
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
