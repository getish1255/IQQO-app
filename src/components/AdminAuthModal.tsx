import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  Lock,
  X,
  KeyRound,
  User,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Mail,
  ArrowLeft,
  HelpCircle
} from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const {
    isAdminAuthModalOpen,
    setIsAdminAuthModalOpen,
    adminModalReason,
    loginAdmin,
    isAdminLoggedIn,
    adminUser,
    logoutAdmin
  } = useOari();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Forgot password mode
  const [isForgotPasswordMode, setIsForgotPasswordMode] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState<string | null>(null);
  const [recoveryError, setRecoveryError] = useState<string | null>(null);

  if (!isAdminAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const result = loginAdmin(username, password);
    if (result.success) {
      setSuccessMsg(`Welcome, ${username}! Admin session active.`);
      setTimeout(() => {
        setIsAdminAuthModalOpen(false);
        setSuccessMsg(null);
        setUsername('');
        setPassword('');
      }, 800);
    } else {
      setErrorMsg(result.message || 'Invalid username or password.');
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryError(null);
    setRecoverySuccess(null);

    const targetEmail = 'iqqovm1@gmail.com';
    if (recoveryEmail.trim().toLowerCase() === targetEmail.toLowerCase()) {
      setRecoverySuccess(`Password recovery instructions and security token have been sent to ${targetEmail}. Please check your inbox.`);
    } else {
      setRecoveryError(`Email address not recognized. Recovery is strictly restricted to administrator: ${targetEmail}`);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setSuccessMsg('Logged out successfully.');
    setTimeout(() => {
      setIsAdminAuthModalOpen(false);
      setSuccessMsg(null);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 font-sans">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-emerald-200 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 text-white p-5 flex items-center justify-between border-b border-emerald-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2 font-serif-theme tracking-wide">
                OARI Admin Authentication
              </h2>
              <p className="text-xs text-emerald-100 font-medium">
                IQQO Central Management Access
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsAdminAuthModalOpen(false);
              setIsForgotPasswordMode(false);
              setRecoverySuccess(null);
              setRecoveryError(null);
            }}
            className="p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-xs text-slate-800">
          {/* Reason Banner if triggered by action */}
          {adminModalReason && !isAdminLoggedIn && !isForgotPasswordMode && (
            <div className="bg-emerald-50/80 border border-emerald-200 p-3 rounded-xl flex items-start gap-2 text-emerald-900">
              <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authentication Required</p>
                <p className="text-[11px] text-emerald-700">{adminModalReason}</p>
              </div>
            </div>
          )}

          {isAdminLoggedIn ? (
            /* Logged In View */
            <div className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-700">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-950">
                  Logged in as Administrator ({adminUser || 'iqqo2026'})
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  You have active administrative privileges to edit portal content, research centers, and Google Sheets sync settings.
                </p>
              </div>

              <div className="pt-2 flex gap-2 justify-center">
                <button
                  onClick={() => setIsAdminAuthModalOpen(false)}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-full transition-all shadow-sm"
                >
                  Continue Editing
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-rose-700 font-bold border border-slate-300 rounded-full transition-all"
                >
                  Log Out
                </button>
              </div>
            </div>
          ) : isForgotPasswordMode ? (
            /* Forgot Password Form */
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                <span>Forgot Administrator Password?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter the registered administrator email address (<strong>iqqovm1@gmail.com</strong>) to receive a secure password reset link.
              </p>

              {recoveryError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{recoveryError}</span>
                </div>
              )}

              {recoverySuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-3.5 rounded-xl flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span className="leading-relaxed">{recoverySuccess}</span>
                </div>
              )}

              <div>
                <label className="block font-bold text-emerald-900 mb-1 uppercase tracking-wider text-[11px]">
                  Registered Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={recoveryEmail}
                    onChange={(e) => setRecoveryEmail(e.target.value)}
                    placeholder="e.g. iqqovm1@gmail.com"
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-xs font-medium focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPasswordMode(false);
                    setRecoveryError(null);
                    setRecoverySuccess(null);
                  }}
                  className="px-3 py-2 text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1.5 transition-all text-xs"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Sign In</span>
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-full transition-all shadow-sm flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Reset Link</span>
                </button>
              </div>
            </form>
          ) : (
            /* Login Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-3 rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div>
                <label className="block font-bold text-emerald-950 mb-1 uppercase tracking-wider text-[11px]">
                  Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-bold text-emerald-950 uppercase tracking-wider text-[11px]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPasswordMode(true);
                      setErrorMsg(null);
                    }}
                    className="text-[11px] text-emerald-700 hover:text-emerald-900 font-bold hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdminAuthModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-full border border-slate-300 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-full transition-all shadow-sm flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sign In as Admin</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
