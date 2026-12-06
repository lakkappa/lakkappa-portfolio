import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceSection({ experience, education, darkMode }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
        <div className="flex items-center gap-2 text-indigo-500 font-bold text-sm uppercase tracking-wider mb-4">
          <Briefcase className="w-4 h-4" />
          Professional Experience
        </div>

        <div className="space-y-5">
          {experience.map((item) => (
            <div key={`${item.period}-${item.company}`} className="pb-4 border-b border-slate-800/40 last:border-none last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-base">{item.role} — {item.company}</h4>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400">{item.period}</span>
              </div>
              <p className="text-xs font-medium text-indigo-400 mt-0.5 mb-1.5">{item.clientProject}</p>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{item.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`p-6 rounded-2xl border h-fit ${darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
        <div className="flex items-center gap-2 text-indigo-500 font-bold text-sm uppercase tracking-wider mb-3">
          <GraduationCap className="w-4 h-4" />
          Education
        </div>
        <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{education}</p>
      </div>
    </section>
  );
}
