import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// ── field component ───────────────────────────────────────────────────────────
function Field({ id, label, type = "text", placeholder, value, onChange, error, autoComplete }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-gray-600">{label}</label>
      <input
        id={id} type={type} placeholder={placeholder}
        value={value} onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete ?? id}
        className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 focus:bg-white
          focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
          transition placeholder-gray-400
          ${error ? "border-red-400 bg-red-50" : "border-gray-200"}`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── password strength ─────────────────────────────────────────────────────────
function PasswordStrength({ password }) {
  const checks = [
    { label: "8+ characters",      ok: password.length >= 8 },
    { label: "Uppercase letter",   ok: /[A-Z]/.test(password) },
    { label: "Number",             ok: /\d/.test(password) },
    { label: "Special character",  ok: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.ok).length;
  const colors = ["bg-red-400", "bg-indigo-400", "bg-yellow-400", "bg-green-500"];
  const labels = ["Weak", "Fair", "Good", "Strong"];

  if (!password) return null;

  return (
    <div className="flex flex-col gap-1.5 mt-1">
      {/* Bar */}
      <div className="flex gap-1 h-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex-1 rounded-full transition-colors ${i < score ? colors[score - 1] : "bg-gray-200"}`}
          />
        ))}
      </div>
      <p className={`text-[11px] font-semibold ${score >= 3 ? "text-green-600" : score === 2 ? "text-yellow-600" : "text-red-500"}`}>
        {labels[score - 1] ?? "Very weak"}
      </p>
      {/* Checklist */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5">
        {checks.map(({ label, ok }) => (
          <li key={label} className={`text-[11px] flex items-center gap-1 ${ok ? "text-green-600" : "text-gray-400"}`}>
            <span>{ok ? "✓" : "·"}</span> {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── page ──────────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [username,   setUsername]   = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [confirm,    setConfirm]    = useState("");
  const [showPw,     setShowPw]     = useState(false);
  const [agreed,     setAgreed]     = useState(false);
  const [errors,     setErrors]     = useState({});
  const [apiError,   setApiError]   = useState("");

  // ── validation ────────────────────────────────────────────────────────────
  function validate() {
    const e = {};
    if (!username.trim())           e.username = "Username is required";
    else if (username.length < 3)   e.username = "Minimum 3 characters";
    else if (username.length > 20)  e.username = "Maximum 20 characters";
    else if (/\s/.test(username))   e.username = "No spaces allowed";

    if (!email.trim())              e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";

    if (!password)                  e.password = "Password is required";
    else if (password.length < 6)   e.password = "Minimum 6 characters";

    if (!confirm)                   e.confirm  = "Please confirm your password";
    else if (confirm !== password)  e.confirm  = "Passwords do not match";

    if (!agreed)                    e.agreed   = "You must agree to the terms";

    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    try {
      await register(username.trim(), email.trim().toLowerCase(), password);
      navigate("/", { replace: true });
    } catch (err) {
      setApiError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-10 font-sans">

      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col gap-6">

        {/* Header */}
        <div className="text-center">
          <Link to="/" className="text-2xl font-black tracking-tight text-gray-900">
            Shop<span className="text-indigo-500">XX</span>
          </Link>
          <h1 className="mt-4 text-xl font-bold text-gray-900">Create your account</h1>
          <p className="mt-1 text-sm text-gray-400">Join ShopXX and start shopping</p>
        </div>

        {/* API error */}
        {apiError && (
          <div role="alert" className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
            </svg>
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <Field
            id="username" label="Username"
            placeholder="johndoe"
            value={username} onChange={setUsername} error={errors.username}
            autoComplete="username"
          />
          <Field
            id="email" label="Email" type="email"
            placeholder="you@example.com"
            value={email} onChange={setEmail} error={errors.email}
            autoComplete="email"
          />

          {/* Password with strength meter */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-gray-600">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className={`w-full px-4 py-3 pr-11 text-sm rounded-xl border bg-gray-50 focus:bg-white
                  focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                  transition placeholder-gray-400
                  ${errors.password ? "border-red-400 bg-red-50" : "border-gray-200"}`}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
            <PasswordStrength password={password} />
          </div>

          {/* Confirm password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirm" className="text-xs font-semibold text-gray-600">Confirm Password</label>
            <input
              id="confirm" type="password" placeholder="••••••••"
              value={confirm} onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 focus:bg-white
                focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                transition placeholder-gray-400
                ${errors.confirm ? "border-red-400 bg-red-50" : confirm && confirm === password ? "border-green-400" : "border-gray-200"}`}
            />
            {errors.confirm && <p className="text-xs text-red-500">{errors.confirm}</p>}
            {!errors.confirm && confirm && confirm === password && (
              <p className="text-xs text-green-600">✓ Passwords match</p>
            )}
          </div>

          {/* Terms checkbox */}
          <label className={`flex items-start gap-3 cursor-pointer rounded-xl p-3 border transition-colors
            ${errors.agreed ? "border-red-300 bg-red-50" : "border-gray-100 bg-gray-50 hover:border-indigo-200"}`}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-indigo-600"
            />
            <span className="text-xs text-gray-500 leading-relaxed">
              I agree to the{" "}
              <a href="#" className="text-indigo-600 hover:underline font-medium">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="text-indigo-600 hover:underline font-medium">Privacy Policy</a>
            </span>
          </label>
          {errors.agreed && <p className="text-xs text-red-500 -mt-2">{errors.agreed}</p>}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Creating account…
              </>
            ) : "Create Account"}
          </button>
        </form>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs text-gray-400">Already have an account?</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <Link
          to="/login"
          className="w-full py-3 text-center border border-indigo-200 text-indigo-600 font-bold text-sm rounded-xl hover:bg-indigo-50 transition-colors"
        >
          Sign In
        </Link>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        © {new Date().getFullYear()} ShopXX
      </p>
    </div>
  );
}
