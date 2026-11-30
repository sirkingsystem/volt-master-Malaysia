import React, { useEffect, useState } from 'react';
import { KeyRound, ShieldCheck, UserCheck, X, AlertCircle } from 'lucide-react';
import { InstructorSession, MASTER_ADMIN_ID_DEFAULT } from '../types/game';
import { sound } from '../lib/sound';

interface StaffLoginModalProps {
  initialTab?: 'admin' | 'instructor';
  onClose: () => void;
  onAdminAuthenticated: (token: string, adminId: string) => void;
  onInstructorAuthenticated: (token: string, session: InstructorSession) => void;
}

export const StaffLoginModal: React.FC<StaffLoginModalProps> = ({
  initialTab = 'admin',
  onClose,
  onAdminAuthenticated,
  onInstructorAuthenticated,
}) => {
  const [tab, setTab] = useState<'admin' | 'instructor'>(initialTab);

  // Master Admin state
  const [adminStatusLoading, setAdminStatusLoading] = useState<boolean>(true);
  const [adminConfigured, setAdminConfigured] = useState<boolean>(true);
  const [envConfigured, setEnvConfigured] = useState<boolean>(false);
  const [adminId, setAdminId] = useState<string>(MASTER_ADMIN_ID_DEFAULT);
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  // Instructor state
  const [instructorId, setInstructorId] = useState<string>('');
  const [instructorPassword, setInstructorPassword] = useState<string>('');

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let active = true;
    const loadStatus = async (): Promise<void> => {
      try {
        const res = await fetch('/api/admin/status');
        if (!res.ok) return;
        const data = (await res.json()) as {
          configured: boolean;
          envConfigured?: boolean;
          expectedAdminId?: string;
        };
        if (active) {
          setAdminConfigured(data.configured);
          setEnvConfigured(Boolean(data.envConfigured));
          if (data.expectedAdminId) {
            setAdminId(data.expectedAdminId);
          }
        }
      } catch {
        // Ignore network errors on status check
      } finally {
        if (active) setAdminStatusLoading(false);
      }
    };
    void loadStatus();
    return () => {
      active = false;
    };
  }, []);

  const handleAdminSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setError('');

    if (!adminConfigured) {
      if (adminPassword.length < 6) {
        setError('Kata laluan mestilah sekurang-kurangnya 6 aksara.');
        return;
      }
      if (adminPassword !== confirmPassword) {
        setError('Sahkan kata laluan tidak sepadan.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint = adminConfigured ? '/api/admin/login' : '/api/admin/claim';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminId: adminId.trim(),
          password: adminPassword,
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        adminId?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setError(data.error || 'Log masuk Master Admin gagal.');
        return;
      }
      sound.playVictory();
      onAdminAuthenticated(data.token, data.adminId || adminId.trim());
    } catch {
      setError('Gagal menghubungi pelayan pengesahan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInstructorSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/instructor/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instructorId: instructorId.trim(),
          password: instructorPassword,
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        instructor?: InstructorSession;
        error?: string;
      };
      if (!res.ok || !data.token || !data.instructor) {
        setError(data.error || 'ID Pengajar atau kata laluan tidak sah.');
        return;
      }
      sound.playVictory();
      onInstructorAuthenticated(data.token, data.instructor);
    } catch {
      setError('Gagal menghubungi pelayan pengesahan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#111827] border border-slate-700 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#0C1322] border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <KeyRound className="w-4 h-4" />
            <span>Akses Pengajar & Master Admin</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#090E1A] border border-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setTab('admin');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'admin'
                  ? 'bg-slate-800 text-amber-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Master Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('instructor');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'instructor'
                  ? 'bg-slate-800 text-sky-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Pengajar Kolej
            </button>
          </div>

          {tab === 'admin' ? (
            adminStatusLoading ? (
              <div className="py-8 text-center text-xs text-slate-400">
                Menyemak status Master Admin...
              </div>
            ) : (
              <form onSubmit={(e) => void handleAdminSubmit(e)} className="space-y-4">
                {!adminConfigured && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200 leading-relaxed">
                    <strong>Persediaan Awal Master Admin:</strong> Tetapkan kata laluan pertama untuk ID <span className="font-mono-tech font-bold">Master_admin</span> bagi mengaktifkan panel kawalan.
                  </div>
                )}

                {adminConfigured && envConfigured && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                    ID <span className="font-mono-tech font-bold">{adminId}</span> dan kata laluan Master Admin dikunci kekal pada tetapan pelayan.
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">
                      ID Master Admin
                    </label>
                    <span className="font-mono-tech text-[10px] text-amber-400 font-semibold">
                      ID Tetap
                    </span>
                  </div>
                  <input
                    type="text"
                    required
                    readOnly
                    value={adminId}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A]/70 border border-slate-800 text-amber-300 text-sm font-mono-tech cursor-not-allowed focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Kata Laluan
                  </label>
                  <input
                    type="password"
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Masukkan kata laluan"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                {!adminConfigured && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Sahkan Kata Laluan
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulang kata laluan"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                )}

                {error && (
                  <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-slate-950 font-bold text-sm transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {submitting
                      ? 'Mengesahkan...'
                      : adminConfigured
                      ? 'Log Masuk Master Admin'
                      : 'Tetapkan & Masuk Master Admin'}
                  </span>
                </button>
              </form>
            )
          ) : (
            <form onSubmit={(e) => void handleInstructorSubmit(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  ID Pengajar
                </label>
                <input
                  type="text"
                  required
                  value={instructorId}
                  onChange={(e) => setInstructorId(e.target.value)}
                  placeholder="Contoh: pengajar_azlan"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm font-mono-tech focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Kata Laluan Pengajar
                </label>
                <input
                  type="password"
                  required
                  value={instructorPassword}
                  onChange={(e) => setInstructorPassword(e.target.value)}
                  placeholder="Masukkan kata laluan pengajar"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1A] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-sky-400"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 text-slate-950 font-bold text-sm transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                <span>{submitting ? 'Mengesahkan...' : 'Log Masuk Pengajar'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
