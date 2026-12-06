import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceSection({ experience, education, darkMode }) {
  return (
    <section id="experience" className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 scroll-mt-24">
      <div className={`lg:col-span-1 p-6 sm:p-8 rounded-[1.5rem] border ${darkMode ? "bg-slate-900/65 border-white/[0.07]" : "bg-white border-slate-200 shadow-sm"}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-indigo-400 text-xs font-bold uppercase tracking-[0.18em] mb-2">Career path</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Professional Experience</h2>
          </div>
          <div className={`p-3 rounded-xl ${darkMode ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-50 text-indigo-600"}`}>
            <Briefcase className="w-5 h-5" />
          </div>
        </div>

        <div className="relative space-y-7 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-violet-500 before:to-transparent">
          {experience.map((item) => (
            <div key={`${item.period}-${item.company}`} className="relative pl-8">
              <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-[4px] border-indigo-500 bg-slate-950 shadow-[0_0_18px_rgba(99,102,241,0.7)]" />
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-base sm:text-lg">{item.role}</h4>
                  <p className="text-sm text-indigo-400 font-semibold mt-0.5">{item.company}</p>
                </div>
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${darkMode ? "bg-white/[0.055] text-slate-300 border border-white/[0.06]" : "bg-slate-100 text-slate-600"}`}>{item.period}</span>
              </div>
              <p className="text-xs font-medium text-violet-400 mt-2 mb-2">{item.clientProject}</p>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{item.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`p-6 rounded-[1.5rem] border h-fit ${darkMode ? "bg-gradient-to-b from-indigo-500/[0.10] to-slate-900/65 border-white/[0.07]" : "bg-gradient-to-b from-indigo-50 to-white border-indigo-100 shadow-sm"}`}>
        <div className="flex items-center gap-2 text-indigo-500 font-bold text-sm uppercase tracking-wider mb-3">
          <GraduationCap className="w-4 h-4" />
          Education
        </div>
        <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{education}</p>
      </div>
    </section>
  );
}
