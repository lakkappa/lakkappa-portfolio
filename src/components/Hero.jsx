import { MapPin, Phone, Sparkles, Download, ArrowDown } from "lucide-react";

export default function Hero({ profile, darkMode }) {
  return (
    <section id="top" className="relative min-h-[520px] flex items-center overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="grid-fade pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative w-full">
        <div className="grid md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)_220px] items-center gap-8 lg:gap-10">
          <div className="relative group shrink-0 justify-self-center float-slow">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 opacity-50 blur-xl transition duration-500 group-hover:opacity-80" />
            <div className={`relative p-2 rounded-[2rem] border ${darkMode ? "bg-slate-950/70 border-white/10" : "bg-white/80 border-white"} shadow-2xl`}>
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-[1.65rem] object-cover object-center"
              />
            </div>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 flex items-center gap-2 ring-4 ring-slate-950/40">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Available for opportunities
            </span>
          </div>

          <div className="text-center md:text-left reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Senior Front-End Engineer
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.55rem] leading-[1.08] font-extrabold tracking-[-0.04em] mb-5">
              Building digital products<br />
              with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400">precision & impact.</span>
            </h1>
            <p className={`text-base sm:text-lg max-w-2xl mb-6 leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm">
              <span className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border ${darkMode ? "border-white/[0.07] bg-white/[0.035] text-slate-300" : "border-slate-200 bg-white text-slate-600"}`}>
                <MapPin className="w-4 h-4 text-indigo-500" />
                {profile.location}
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border transition hover:border-indigo-500/50 hover:text-indigo-400 ${darkMode ? "border-white/[0.07] bg-white/[0.035] text-slate-300" : "border-slate-200 bg-white text-slate-600"}`}
              >
                <Phone className="w-4 h-4 text-indigo-500" />
                {profile.phone}
              </a>
            </div>
          </div>

          <div className="hidden lg:grid gap-3">
            {profile.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`reveal p-4 rounded-2xl border backdrop-blur-md ${darkMode ? "bg-slate-900/60 border-white/[0.07]" : "bg-white/85 border-slate-200 shadow-sm"}`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">{stat.value}</div>
                <div className={`text-xs font-semibold mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 md:hidden gap-3">
          {profile.stats.map((stat) => (
            <div key={stat.label} className={`p-3 rounded-2xl border text-center ${darkMode ? "bg-slate-900/60 border-white/[0.07]" : "bg-white border-slate-200"}`}>
              <div className="text-xl font-extrabold text-indigo-400">{stat.value}</div>
              <div className={`text-[10px] mt-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Resume and Experience Section */}
        <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a
            href={profile.resumeUrl}
            download="Lakkappa-Pujari-Resume.html"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20 transition"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
          <a
            href="#experience"
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-bold transition ${darkMode ? "border-white/10 bg-white/[0.04] hover:border-indigo-500/50" : "border-slate-200 bg-white hover:border-indigo-400"}`}
          >
            <ArrowDown className="w-4 h-4" />
            View Experience
          </a>
        </div>
      </div>
    </section>
  );
}
