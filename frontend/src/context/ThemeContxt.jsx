import { createContext, useContext, useState, useEffect, useMemo } from "react";

// ─── Shape ────────────────────────────────────────────────────────────────────
// {
//   theme:        "light" | "dark"
//   toggleTheme() → void
//   isDark:       boolean
// }

const ThemeContext = createContext(null);

// ─── Helper: read saved preference or system preference ───────────────────────
function getInitialTheme() {
  const saved = localStorage.getItem("shopxx-theme");
  if (saved === "dark" || saved === "light") return saved;
  // Fall back to OS preference
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply / remove the "dark" class on <html> whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("shopxx-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const value = useMemo(
    () => ({ theme, toggleTheme, isDark: theme === "dark" }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
