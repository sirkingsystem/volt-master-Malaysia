import React, { useEffect, useMemo, useState } from 'react';
import { Award, Building2, CheckCircle2, Crown, Medal, Trophy, Users } from 'lucide-react';
import { BLUEPRINT_LIMITS, College, PlayerPublicProfile } from '../types/game';

interface LeaderboardPanelProps {
  players: PlayerPublicProfile[];
  colleges: College[];
  currentUid: string;
  myCollegeId?: string;
}

export const LeaderboardPanel: React.FC<LeaderboardPanelProps> = ({
  players,
  colleges,
  currentUid,
  myCollegeId,
}) => {
  const [tab, setTab] = useState<'top' | 'completed'>('top');
  const [collegeFilter, setCollegeFilter] = useState<string>(myCollegeId || 'ALL');

  useEffect(() => {
    if (myCollegeId) {
      setCollegeFilter(myCollegeId);
    }
  }, [myCollegeId]);

  const mergedColleges = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number }>();

    colleges.forEach((c) => {
      if (c.id && c.name) {
        map.set(c.id, { id: c.id, name: c.name, count: 0 });
      }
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

    const all = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
    const withPlayers = all.filter((c) => c.count > 0);
    const emptyColleges = all.filter((c) => c.count === 0);
    return { withPlayers, emptyColleges };
  }, [colleges, players]);

  const collegeFilteredPlayers = useMemo(() => {
    if (collegeFilter === 'ALL') return players;
    return players.filter((p) => (p.collegeId || 'umum') === collegeFilter);
  }, [players, collegeFilter]);

  const sortedPlayers = useMemo(() => {
    return [...collegeFilteredPlayers].sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      if (a.finalCompleted !== b.finalCompleted) return a.finalCompleted ? -1 : 1;
      return b.completedTopicsCount - a.completedTopicsCount;
    });
  }, [collegeFilteredPlayers]);

  const completedUsers = useMemo(
    () =>
      sortedPlayers.filter(
        (p) => p.finalCompleted || (p.completedLevels && p.completedLevels.length > 0)
      ),
    [sortedPlayers]
  );

  const visibleList = tab === 'top' ? sortedPlayers : completedUsers;
  const myRank = sortedPlayers.findIndex((p) => p.uid === currentUid) + 1;

  return (
    <aside className="bg-[#111827] border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
            <Trophy className="w-4 h-4" />
            <span>Papan Pendahulu Masa Nyata</span>
          </div>
          <h2 className="text-lg font-bold text-slate-50 mt-0.5">Kedudukan Peserta</h2>
        </div>
        {myRank > 0 && (
          <div className="text-right">
            <div className="text-[11px] text-slate-400">Kedudukan Anda</div>
            <div className="font-mono-tech text-base font-bold text-amber-400 tabular-nums">
              #{myRank} / {sortedPlayers.length}
            </div>
          </div>
        )}
      </div>

      {/* College Record Separation Selector */}
      <div className="space-y-1.5">
        <label
          htmlFor="leaderboardCollegeFilter"
          className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400"
        >
          <Building2 className="w-3.5 h-3.5 text-amber-400" />
          <span>Rekod Mengikut Kolej</span>
        </label>
        <select
          id="leaderboardCollegeFilter"
          value={collegeFilter}
          onChange={(e) => setCollegeFilter(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#090E1A] border border-slate-700 text-xs font-medium text-slate-100 focus:outline-none focus:border-amber-400"
        >
          {mergedColleges.withPlayers.length > 0 && (
            <optgroup label="Kolej Mempunyai Pelatih">
              {mergedColleges.withPlayers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.count} Pelatih)
                </option>
              ))}
            </optgroup>
          )}
          <option value="ALL">Semua Kolej ({players.length} Pelatih)</option>
          {mergedColleges.emptyColleges.length > 0 && (
            <optgroup label="Kolej Berdaftar Lain (0 Pelatih)">
              {mergedColleges.emptyColleges.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (0 Pelatih)
                </option>
              ))}
            </optgroup>
          )}
        </select>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-slate-800/90 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Users className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            <strong className="font-mono-tech text-slate-100 tabular-nums">{sortedPlayers.length}</strong>{' '}
            Peserta Kolej
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <Crown className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong className="font-mono-tech text-emerald-400 tabular-nums">{completedUsers.length}</strong>{' '}
            Tamat Cabaran
          </span>
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-[#090E1A] rounded-lg border border-slate-800">
        <button
          type="button"
          onClick={() => setTab('top')}
          className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            tab === 'top'
              ? 'bg-slate-800 text-amber-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Kedudukan Teratas
        </button>
        <button
          type="button"
          onClick={() => setTab('completed')}
          className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            tab === 'completed'
              ? 'bg-slate-800 text-emerald-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Tamat Tahap ({completedUsers.length})
        </button>
      </div>

      {/* Player List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[500px] pr-1">
        {visibleList.length === 0 ? (
          <div className="py-10 px-4 text-center border border-dashed border-slate-800 rounded-xl space-y-2">
            <Award className="w-7 h-7 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400 leading-relaxed">
              {tab === 'completed'
                ? 'Belum ada peserta bagi kolej ini yang menamatkan mana-mana Cabaran Akhir Tahap 2, 3, 4 atau 5.'
                : 'Belum ada peserta berdaftar bagi pilihan kolej ini.'}
            </p>
          </div>
        ) : (
          visibleList.map((player) => {
            const rank = sortedPlayers.findIndex((p) => p.uid === player.uid) + 1;
            const isMe = player.uid === currentUid;
            return (
              <div
                key={player.uid}
                className={`p-3 rounded-xl border transition-colors flex items-center gap-3 ${
                  isMe
                    ? 'bg-amber-500/10 border-amber-500/40'
                    : 'bg-[#0C1322] border-slate-800/90'
                }`}
              >
                <div className="w-7 text-center shrink-0">
                  {rank === 1 ? (
                    <Crown className="w-5 h-5 text-amber-400 mx-auto" />
                  ) : rank === 2 ? (
                    <Medal className="w-5 h-5 text-slate-300 mx-auto" />
                  ) : rank === 3 ? (
                    <Medal className="w-5 h-5 text-orange-400 mx-auto" />
                  ) : (
                    <span className="font-mono-tech text-xs font-bold text-slate-400 tabular-nums">
                      #{rank}
                    </span>
                  )}
                </div>

                <img
                  src={player.selfieDataUrl}
                  alt={`Swafoto ${player.displayName}`}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0 bg-slate-900"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-100 truncate">
                      {player.displayName}
                    </span>
                    {isMe && (
                      <span className="text-[11px] font-semibold text-amber-400 shrink-0">
                        (Anda)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate mt-0.5">
                    <span className="truncate">{player.collegeName || player.cohort}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tech shrink-0">
                      {player.completedCUsCount}/{BLUEPRINT_LIMITS.maxCUsCount} CU
                    </span>
                  </div>
                  {(player.className || player.instructorName) && (
                    <div className="text-[10px] text-slate-500 truncate">
                      {player.className
                        ? `Kelas: ${player.className}`
                        : `Pengajar: ${player.instructorName}`}
                    </div>
                  )}
                  {(player.finalCompleted || (player.completedLevels && player.completedLevels.length > 0)) && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Tamat{' '}
                        {player.completedLevels && player.completedLevels.length > 0
                          ? player.completedLevels
                              .map((l) => l.replace('T', 'Tahap '))
                              .join(' · ')
                          : 'Tahap 2'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono-tech text-sm font-bold text-amber-400 tabular-nums">
                    {player.totalScore.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">mata</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
