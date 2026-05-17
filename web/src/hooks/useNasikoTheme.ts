import { useCallback, useEffect, useState } from "react";

export function useNasikoTheme() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("nasiko-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", initialDark);
    setDarkMode(initialDark);
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("nasiko-theme", next ? "dark" : "light");
      return next;
    });
  }, []);

  return { darkMode, toggleTheme };
}
