import React, { useMemo, useState } from 'react';
import { ArrowLeft, Building2, Crown, LogOut, Users } from 'lucide-react';
import { InstructorSession, PlayerPublicProfile } from '../types/game';
import { sound } from '../lib/sound';

interface InstructorPanelProps {
  session: InstructorSession;
  players: PlayerPublicProfile[];
  hasFirebaseUser: boolean;
  onConnectGoogle: () => Promise<void>;
  onSignOutInstructor: () => void;
  onBack: () => void;
}

export const InstructorPanel: React.FC<InstructorPanelProps> = ({
  session,
  players,
  hasFirebaseUser,
  onConnectGoogle,
  onSignOutInstructor,
  onBack,
}) => {
  const [filterMode, setFilterMode] = useState<'my_students' | 'college'>('my_students');

  const collegePlayers = useMemo(
    () =>
      players
        .filter((p) => p.collegeId === session.collegeId)
        .sort((a, b) => b.totalScore - a.totalScore),
    [players, session.collegeId]
  );

  const visiblePlayers = useMemo(() => {
    if (filterMode === 'college') return collegePlayers;
    return collegePlayers.filter(
      (p) =>
        (p.instructorName || '').toLowerCase() === session.instructorName.toLowerCase()
    );
  }, [collegePlayers, filterMode, session.instructorName]);

  const completedCount = visiblePlayers.filter((p) => p.finalCompleted).length;
  const avgScore =
    visiblePlayers.length > 0
      ? Math.round(
          visiblePlayers.reduce((sum, p) => sum + p.totalScore, 0) / visiblePlayers.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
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
            <div className="font-mono-tech text-[11px] text-sky-400 font-bold">
              PORTAL PENGAJAR · ID: {session.instructorId}
            </div>
            <h1 className="text-lg font-bold text-slate-50">
              {session.instructorName} — {session.collegeName}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOutInstructor}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          Log Keluar Pengajar
        </button>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-8 space-y-6">
        {!hasFirebaseUser && (
          <div className="p-4 rounded-xl bg-sky-500/15 border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs md:text-sm text-sky-100">
              <strong>Sambungan Pangkalan Data Diperlukan:</strong> Sila sambungkan akaun Google untuk memuat turun senarai rekod pelatih terkini dari Firestore secara masa nyata.
            </div>
            <button
              type="button"
              onClick={() => void onConnectGoogle()}
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
            >
              Sambung Google
            </button>
          </div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <span>Jumlah Pelatih</span>
            </div>
            <div className="font-mono-tech text-2xl font-bold text-slate-50 tabular-nums mt-1">
              {visiblePlayers.length}
            </div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tamat Tahap 2</span>
            </div>
            <div className="font-mono-tech text-2xl font-bold text-emerald-400 tabular-nums mt-1">
              {completedCount}
            </div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Purata Skor</span>
            </div>
            <div className="font-mono-tech text-2xl font-bold text-amber-400 tabular-nums mt-1">
              {avgScore.toLocaleString()}
            </div>
          </div>
        </section>

        <section className="bg-[#111827] border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-50">
              Pemantauan Kemajuan Pelatih ({session.collegeName})
            </h2>

            <div className="grid grid-cols-2 gap-1 p-1 bg-[#090E1A] border border-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setFilterMode('my_students')}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filterMode === 'my_students'
                    ? 'bg-slate-800 text-sky-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pelatih Saya
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('college')}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filterMode === 'college'
                    ? 'bg-slate-800 text-amber-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Semua di Kolej Ini
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {visiblePlayers.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-800 rounded-xl">
                Tiada rekod pelatih berdaftar di bawah tapisan ini.
              </div>
            ) : (
              visiblePlayers.map((player, index) => (
                <div
                  key={player.uid}
                  className="p-3.5 rounded-xl bg-[#0C1322] border border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono-tech text-xs font-bold text-slate-400 w-6 text-center shrink-0">
                      #{index + 1}
                    </span>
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
                        Pengajar: {player.instructorName || '-'} · {player.completedCUsCount}/4 CU ·{' '}
                        {player.completedTopicsCount}/13 Tajuk
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono-tech text-sm font-bold text-amber-400 tabular-nums">
                      {player.totalScore.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-500">mata</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
