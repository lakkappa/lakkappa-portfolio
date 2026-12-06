export default function SkillCard({ skill, darkMode, onSelect, getCategoryIcon }) {
  return (
    <article
      onClick={() => onSelect(skill)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(skill);
        }
      }}
      role="button"
      tabIndex={0}
      className={`group cursor-pointer rounded-[1.35rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 flex flex-col ${
        darkMode
          ? "bg-slate-900/75 border-white/[0.07] hover:border-indigo-400/40 hover:shadow-[0_24px_70px_-28px_rgba(99,102,241,0.55)]"
          : "bg-white border-slate-200/80 hover:border-indigo-300 hover:shadow-[0_24px_70px_-28px_rgba(79,70,229,0.35)]"
      }`}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={skill.image}
          alt={skill.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-slate-950/10" />

        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-white backdrop-blur-md border border-white/10">
          {getCategoryIcon(skill.category)}
          {skill.category}
        </span>

        <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-600/90 text-white backdrop-blur-md">
          {skill.years}
        </span>

        <div className="absolute bottom-3 left-3.5 right-3.5">
          <div className="flex justify-between text-xs font-medium text-white mb-1">
            <span>{skill.level}</span>
            <span>{skill.proficiency}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
              style={{ width: `${skill.proficiency}%` }}
            />
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">
          {skill.title}
        </h3>

        <p
          className={`text-sm leading-relaxed mb-4 ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {skill.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-slate-800/40">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-md text-xs font-medium ${
                darkMode
                  ? "bg-slate-800 text-slate-300"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
