import { NavLink, Outlet } from "react-router-dom";
import { useNasikoTheme } from "@/hooks/useNasikoTheme";

function navClasses({ isActive }: { isActive: boolean }) {
  return [
    "rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200",
    isActive
      ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/40 dark:bg-blue-500 dark:ring-blue-400/40"
      : "text-slate-600 hover:bg-[var(--nasiko-muted)] hover:text-[var(--nasiko-fg)] dark:text-slate-400 dark:hover:text-slate-100",
  ].join(" ");
}

export function NasikoLayout() {
  const { darkMode, toggleTheme } = useNasikoTheme();

  return (
    <div className="min-h-screen bg-[var(--nasiko-bg)]">
      <div className="sticky top-0 z-40 border-b border-[var(--nasiko-border)] bg-[var(--nasiko-header)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <NavLink to="/logs" className="group shrink-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Nasiko
              </p>
              <p className="mt-0.5 text-sm font-bold text-[var(--nasiko-fg)] group-hover:text-blue-700 dark:group-hover:text-blue-300">
                Web shell
              </p>
            </NavLink>
            <nav className="flex flex-wrap items-center gap-1.5" aria-label="Primary">
              <NavLink to="/logs" className={navClasses}>
                Logs
              </NavLink>
              <NavLink to="/agents" className={navClasses}>
                Agents
              </NavLink>
              <NavLink to="/setup" className={navClasses}>
                Local setup
              </NavLink>
            </nav>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] px-3 py-2 text-sm font-medium text-[var(--nasiko-fg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>

      <Outlet />

      <footer className="border-t border-[var(--nasiko-border)] py-6 text-center text-xs text-slate-500 dark:text-slate-500">
        Nasiko open-source · React module (Agents and Logs use mock data until API wiring lands)
      </footer>
    </div>
  );
}
