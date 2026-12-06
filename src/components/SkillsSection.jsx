import { Suspense, lazy } from "react";
import { Search } from "lucide-react";

const SkillCard = lazy(() => import("./SkillCard.jsx"));

export default function SkillsSection({
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  filteredSkills,
  darkMode,
  getCategoryIcon,
  onSelectSkill,
}) {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="flex items-end justify-between gap-6 mb-7">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-[0.18em] mb-3">
            <span className="w-8 h-px bg-indigo-500" />
            Core expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Skills & capabilities</h2>
        </div>
        <span className={`hidden sm:block text-sm ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
          {filteredSkills.length} areas
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition flex items-center gap-2 ${
                  active
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : darkMode
                    ? "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
                    : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                }`}
              >
                {category !== "All" && getCategoryIcon(category)}
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${darkMode ? "text-slate-500" : "text-slate-400"}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search skills or tools..."
            className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border outline-none transition ${
              darkMode
                ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-indigo-500"
                : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-600"
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        <Suspense fallback={<div className="md:col-span-2 text-center text-sm text-slate-400 py-8">Loading skill cards...</div>}>
          {filteredSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              darkMode={darkMode}
              onSelect={onSelectSkill}
              getCategoryIcon={getCategoryIcon}
            />
          ))}
        </Suspense>
      </div>
    </section>
  );
}
