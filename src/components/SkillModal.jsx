import { Award, CheckCircle2, X } from "lucide-react";

export default function SkillModal({ skill, darkMode, onClose }) {
  if (!skill) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl overflow-hidden border shadow-2xl ${
          darkMode
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        <div className="relative h-56">
          <img src={skill.image} alt={skill.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 mb-1">
              <Award className="w-4 h-4" />
              {skill.category} • {skill.level} ({skill.years})
            </div>
            <h2 className="text-2xl font-bold text-white">{skill.title}</h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            {skill.summary}
          </p>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-3">Key Experience & Impact</h4>
            <ul className="space-y-2.5">
              {skill.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-3">Tools & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    darkMode
                      ? "bg-slate-800 text-slate-200 border border-slate-700"
                      : "bg-slate-100 text-slate-800 border border-slate-200"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {skill.featuredProject && (
            <div className={`p-4 rounded-2xl border ${darkMode ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
              <span className="text-xs font-semibold text-indigo-500">Featured Work</span>
              <h5 className="font-bold text-base">{skill.featuredProject.name}</h5>
              <p className={`text-xs mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{skill.featuredProject.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
