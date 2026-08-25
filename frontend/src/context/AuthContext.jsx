import { createContext, useContext, useState, useCallback, useEffect } from "react";

// ─── Config ───────────────────────────────────────────────────────────────────
const API_BASE = "http://localhost:3000";

// ─── Context ──────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

// ─────────────────────────────────────────────────────────────────────────────
//  Pure helpers  (no React state — safe to call outside components)
// ─────────────────────────────────────────────────────────────────────────────

/** Persist / clear the JWT in localStorage */
function saveToken(token) {
  if (token) {
    localStorage.setItem("shopxx-token", token);
    localStorage.setItem("token", token); // backward compat
  } else {
    localStorage.removeItem("shopxx-token");
    localStorage.removeItem("token");
  }
}

/** Read the JWT from localStorage — checks both keys */
function readToken() {
  return localStorage.getItem("shopxx-token") ?? localStorage.getItem("token") ?? null;
}

/**
 * Decode a JWT payload without any crypto verification.
 * Returns null on any parse failure.
 */
function parseJwt(token) {
  try {
    const b64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(b64));
  } catch {
    return null;
  }
}

/** Returns true when the token is present AND not expired */
function isTokenValid(token) {
  if (!token) return false;
  const payload = parseJwt(token);
  if (!payload?.exp) return false;
  // exp is in seconds; add 10-second buffer
  return payload.exp * 1000 > Date.now() + 10_000;
}

/** Convert network / server errors into readable strings */
function humanError(err) {
  const msg = err?.message ?? "";
  if (msg.includes("Failed to fetch") || msg.includes("ERR_CONNECTION_REFUSED") || msg.includes("NetworkError")) {
    return "Cannot reach the server. Make sure the backend is running on port 3000.";
  }
  if (msg.includes("AbortError") || msg.includes("aborted")) {
    return "Request timed out. Please try again.";
  }
  return msg || "Something went wrong. Please try again.";
}

/** fetch() wrapper with a default 10-second timeout */
async function apiFetch(path, options = {}, timeoutMs = 10_000) {
  const ctrl  = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: ctrl.signal,
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  AuthProvider
// ─────────────────────────────────────────────────────────────────────────────

export function AuthProvider({ children }) {
  // Initialise synchronously from localStorage so isAuth is correct on first render
  const [token,   setToken]   = useState(() => {
    const t = readToken();
    return isTokenValid(t) ? t : null;
  });

  const [user,    setUser]    = useState(() => {
    const t = readToken();
    if (!isTokenValid(t)) return null;
    return parseJwt(t) ?? null;
  });

  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  // ── Auto-logout when the stored token expires ────────────────────────────
  useEffect(() => {
    if (!token) return;
    const payload = parseJwt(token);
    if (!payload?.exp) return;

    const msLeft = payload.exp * 1000 - Date.now();
    if (msLeft <= 0) {
      // Already expired — clear immediately
      saveToken(null); setToken(null); setUser(null);
      return;
    }

    const timer = setTimeout(() => {
      saveToken(null); setToken(null); setUser(null);
      setError("Your session has expired. Please sign in again.");
    }, msLeft);

    return () => clearTimeout(timer);
  }, [token]);

  // ── Internal setter used by login & register ─────────────────────────────
  function applyAuth(tokenStr, userObj) {
    saveToken(tokenStr);
    setToken(tokenStr);
    setUser(userObj ?? parseJwt(tokenStr));
    setError(null);
  }

  // ────────────────────────────────────────────────────────────────────────
  //  PUBLIC API
  // ────────────────────────────────────────────────────────────────────────

  /** POST /api/auth/v1/login */
  const login = useCallback(async (email, password) => {
    setLoading(true); setError(null);
    try {
      const res  = await apiFetch("/api/auth/v1/login", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          email:    email.trim().toLowerCase(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Login failed");
      applyAuth(data.token, data.user);
      return data;
    } catch (err) {
      const msg = humanError(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /** POST /api/auth/v1/register */
  const register = useCallback(async (username, email, password) => {
    setLoading(true); setError(null);
    try {
      const res  = await apiFetch("/api/auth/v1/register", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          username: username.trim(),
          email:    email.trim().toLowerCase(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Registration failed");
      // Some register endpoints return a token immediately — log in if so
      if (data.token) applyAuth(data.token, data.user);
      return data;
    } catch (err) {
      const msg = humanError(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /** POST /api/auth/v1/forgot-password */
  const forgotPassword = useCallback(async (email) => {
    setLoading(true); setError(null);
    try {
      const res  = await apiFetch("/api/auth/v1/forgot-password", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Request failed");
      return data.message;
    } catch (err) {
      const msg = humanError(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /** POST /api/auth/v1/reset-password/:token */
  const resetPassword = useCallback(async (resetToken, newPassword) => {
    setLoading(true); setError(null);
    try {
      const res  = await apiFetch(`/api/auth/v1/reset-password/${resetToken}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ password: newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Reset failed");
      return data.message;
    } catch (err) {
      const msg = humanError(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Update profile fields locally (name, email, phone, avatar).
   * If the backend is available it also PATCHes the user record.
   * Works offline — local update always succeeds.
   */
  const updateProfile = useCallback(async (fields = {}) => {
    // Update local user state immediately
    setUser((prev) => ({ ...prev, ...fields }));

    // Optionally sync to backend if a token exists
    if (!token) return;
    try {
      await apiFetch("/api/users/v1/update", {
        method:  "PUT",
        headers: {
          "Content-Type":  "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(fields),
      });
    } catch {
      // Silently ignore — local state is already updated
    }
  }, [token]);

  /** Clear all auth state and remove token from storage */
  const logout = useCallback(() => {
    saveToken(null);
    setToken(null);
    setUser(null);
    setError(null);
  }, []);

  /** Clear the current error banner */
  const clearError = useCallback(() => setError(null), []);

  // ────────────────────────────────────────────────────────────────────────
  //  Derived helpers exposed to consumers
  // ────────────────────────────────────────────────────────────────────────
  const isAuth    = Boolean(token) && isTokenValid(token);
  const isAdmin   = user?.role === "admin";
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  const value = {
    // State
    user,
    token,
    loading,
    error,
    isAuth,
    isAdmin,
    authHeader,       // convenience — use in any fetch({ headers: authHeader })

    // Actions
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    updateProfile,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  useAuth hook
// ─────────────────────────────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
