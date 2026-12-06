import { Mail, Moon, Sun } from "lucide-react";

export default function Header({ profile, darkMode, onToggleTheme }) {
  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors ${
        darkMode
          ? "bg-slate-950/80 border-slate-800/80"
          : "bg-white/80 border-slate-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
            LP
          </div>
          <span className="font-bold tracking-tight text-lg">{profile.name}</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-sm"
          >
            <Mail className="w-4 h-4" />
            {profile.email}
          </a>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            className={`p-2.5 rounded-full border transition ${
              darkMode
                ? "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800"
                : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
