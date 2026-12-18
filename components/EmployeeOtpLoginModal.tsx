'use client';

import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: (employeeName: string, employeeId: string) => void;
}

export default function EmployeeOtpLoginModal({ open, onClose, onSuccess }: Props) {
  const { lang } = useLanguage();
  const [employeeId, setEmployeeId] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'IDENTIFY' | 'OTP'>('IDENTIFY');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const hasSupabase = Boolean(supabaseUrl && supabaseKey && !supabaseUrl.includes('your_supabase'));

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId.trim() || !email.trim()) return;
    setLoading(true);
    setStatusMsg('');

    try {
      if (hasSupabase && supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error } = await supabase.auth.signInWithOtp({ email: email.trim() });
        if (error) throw error;
        setStatusMsg(lang === 'TE' ? 'OTP మీ ఇమెయిల్‌కు పంపబడింది.' : 'OTP sent to your email.');
      } else {
        setStatusMsg(
          lang === 'TE'
            ? 'డెమో మోడ్: కొనసాగడానికి 123456 నమోదు చేయండి.'
            : 'Preview Mode (no Supabase env): enter 123456 to continue.'
        );
      }
      setStep('OTP');
    } catch (err: unknown) {
      setStatusMsg(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg('');
    try {
      if (hasSupabase && supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error } = await supabase.auth.verifyOtp({
          email: email.trim(),
          token: otp.trim(),
          type: 'email',
        });
        if (error) throw error;
      } else if (otp.trim() !== '123456') {
        throw new Error('In preview mode, please enter 123456.');
      }
      onSuccess(employeeName.trim() || employeeId.trim(), employeeId.trim());
      setStep('IDENTIFY');
      setOtp('');
    } catch (err: unknown) {
      setStatusMsg(err instanceof Error ? err.message : 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-extrabold text-slate-900">
            {lang === 'TE' ? 'ఉద్యోగి / పెన్షనర్ OTP లాగిన్' : 'Employee ID / PPO + OTP Login'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {step === 'IDENTIFY' ? (
          <form onSubmit={handleSendOtp} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Employee ID / PPO Number
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 1425890 or PPO-4412"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name (for Service Card)
              </label>
              <input
                type="text"
                placeholder="e.g. Ramesh Kumar"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address (for OTP)
              </label>
              <input
                type="email"
                required
                placeholder="name@telangana.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            {statusMsg && <p className="text-xs text-amber-700 font-medium">{statusMsg}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 text-sm transition"
            >
              {loading ? 'Sending...' : 'Send Login OTP →'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <p className="text-xs text-slate-600">{statusMsg}</p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Enter 6-Digit OTP</label>
              <input
                type="text"
                required
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('IDENTIFY')}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 text-sm transition"
              >
                {loading ? 'Verifying...' : 'Verify & Sign In'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
