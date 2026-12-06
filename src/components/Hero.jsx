import { MapPin, Phone, Sparkles } from "lucide-react";

export default function Hero({ profile, darkMode }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/15 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-75 blur group-hover:opacity-100 transition duration-500" />
            <img
              src={profile.avatar}
              alt={profile.name}
              className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover border-2 border-white/20 shadow-2xl"
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500 text-white shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              {profile.availability}
            </span>
          </div>

          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {profile.name}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">{profile.role}</h1>
            <p className={`text-base sm:text-lg max-w-2xl mb-5 leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
              <span className={`inline-flex items-center gap-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                <MapPin className="w-4 h-4 text-indigo-500" />
                {profile.location}
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className={`inline-flex items-center gap-1.5 hover:text-indigo-400 transition ${darkMode ? "text-slate-400" : "text-slate-600"}`}
              >
                <Phone className="w-4 h-4 text-indigo-500" />
                {profile.phone}
              </a>
            </div>
          </div>

          <div className={`w-full md:w-auto grid grid-cols-3 md:grid-cols-1 gap-4 p-5 rounded-2xl border ${darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
            {profile.stats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="text-2xl font-extrabold text-indigo-500">{stat.value}</div>
                <div className={`text-xs font-medium ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
