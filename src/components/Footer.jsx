import { Github, Linkedin, Mail } from "lucide-react";
import { getGmailComposeUrl } from "../utils/email.js";

export default function Footer({ profile, darkMode }) {
  const gmailUrl = getGmailComposeUrl(profile.email);

  return (
    <footer
      className={`border-t py-9 text-center text-sm ${
        darkMode
          ? "border-white/[0.07] text-slate-500 bg-slate-950/30"
          : "border-slate-200 text-slate-500 bg-white/40"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>
          © {new Date().getFullYear()}{" "}
          <strong
            className={
              darkMode ? "text-slate-300" : "text-slate-700"
            }
          >
            {profile.name}
          </strong>
        </span>
        <div className="flex gap-4">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition"
          >
            <Mail className="inline-block" />
            {profile.email}
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              className="inline-flex items-center gap-1.5 hover:text-indigo-400 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          )}
          {profile.github && (
            <a
              href={profile.github}
              className="inline-flex items-center gap-1.5 hover:text-indigo-400 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
