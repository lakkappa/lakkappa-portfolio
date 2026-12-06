import { Mail, Moon, Sun, Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import { getGmailComposeUrl } from "../utils/email.js";

export default function Header({ profile, darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const gmailUrl = getGmailComposeUrl(profile.email);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors backdrop-blur-xl ${
        darkMode
          ? "bg-slate-950/72 border-white/[0.07]"
          : "bg-white/75 border-slate-200/80"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3" onClick={closeMenu}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-extrabold shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
            LP
          </div>
          <div>
            <span className="block font-extrabold tracking-tight text-[15px] leading-tight">
              {profile.name}
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.18em] mt-1 ${
                darkMode ? "text-slate-500" : "text-slate-400"
              }`}
            >
              Portfolio
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <a href="#skills" className="hover:text-indigo-400 transition">
            Skills
          </a>
          <a href="#experience" className="hover:text-indigo-400 transition">
            Experience
          </a>
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-indigo-400 transition"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className={`hidden sm:inline-flex p-2.5 rounded-full border transition ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"
                  : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className={`hidden sm:inline-flex p-2.5 rounded-full border transition ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"
                  : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-sm"
          >
            <Mail className="w-4 h-4" />
            Contact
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
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            className={`lg:hidden p-2.5 rounded-full border ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className={`lg:hidden border-t px-4 py-3 flex flex-col gap-2 ${
            darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"
          }`}
        >
          <a
            href="#skills"
            onClick={closeMenu}
            className="px-3 py-2 rounded-lg hover:bg-indigo-500/10"
          >
            Skills
          </a>
          <a
            href="#experience"
            onClick={closeMenu}
            className="px-3 py-2 rounded-lg hover:bg-indigo-500/10"
          >
            Experience
          </a>
          <a
            href={gmailUrl}
            onClick={closeMenu}
            className="px-3 py-2 rounded-lg hover:bg-indigo-500/10"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
