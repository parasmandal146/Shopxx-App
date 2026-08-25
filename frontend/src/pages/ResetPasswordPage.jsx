import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ResetPasswordPage() {
  const { token }              = useParams();
  const { resetPassword, loading } = useAuth();
  const navigate               = useNavigate();

  const [password,  setPassword]  = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [showPw,    setShowPw]    = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!password)               { setError("Password is required"); return; }
    if (password.length < 6)     { setError("Minimum 6 characters"); return; }
    if (password !== confirm)    { setError("Passwords do not match"); return; }

    try {
      await resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => navigate("/login", { replace: true }), 3000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col gap-6">

        <div className="text-center">
          <Link to="/" className="text-2xl font-black tracking-tight text-gray-900">
            Shop<span className="text-violet-500">XX</span>
          </Link>
          <h1 className="mt-4 text-xl font-bold text-gray-900">Set New Password</h1>
          <p className="mt-1 text-sm text-gray-400">Choose a strong password for your account</p>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
              <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <p className="text-sm font-semibold text-gray-700">Password reset successfully!</p>
            <p className="text-xs text-gray-400">Redirecting to sign in…</p>
            <Link to="/login" className="text-sm text-violet-600 hover:underline font-medium">Go to Sign In</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {error && (
              <div role="alert" className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
                {error}
              </div>
            )}

            {/* New password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-pw" className="text-xs font-semibold text-gray-600">New Password</label>
              <div className="relative">
                <input
                  id="new-pw"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full px-4 py-3 pr-11 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition placeholder-gray-400"
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw
                    ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            {/* Confirm */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm-pw" className="text-xs font-semibold text-gray-600">Confirm Password</label>
              <input
                id="confirm-pw" type="password" placeholder="••••••••"
                value={confirm} onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
                className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition placeholder-gray-400
                  ${confirm && confirm === password ? "border-emerald-400" : "border-gray-200"}`}
              />
              {confirm && confirm === password && (
                <p className="text-xs text-emerald-600">✓ Passwords match</p>
              )}
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-bold text-sm rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2">
              {loading
                ? <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Resetting…</>
                : "Reset Password"
              }
            </button>
          </form>
        )}
      </div>
      <p className="mt-6 text-xs text-gray-400">© {new Date().getFullYear()} ShopXX</p>
    </div>
  );
}
