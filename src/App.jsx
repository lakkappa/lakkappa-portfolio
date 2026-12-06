import React, { useState } from "react";
import { Code2, Server, Palette, Cloud, Layers } from "lucide-react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import Footer from "./components/Footer.jsx";
import SkillModal from "./components/SkillModal.jsx";
import portfolioData from "./data/portfolio.json";

const { profile: PROFILE_DATA, experience: EXPERIENCE_DATA, skills: SKILLS_DATA, categories: CATEGORIES } = portfolioData;

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSkill, setActiveSkill] = useState(null);

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory =
      selectedCategory === "All" || skill.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      skill.title.toLowerCase().includes(query) ||
      skill.summary.toLowerCase().includes(query) ||
      skill.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Frontend":
        return <Code2 className="w-4 h-4" />;
      case "Backend":
        return <Server className="w-4 h-4" />;
      case "UI/UX Design":
        return <Palette className="w-4 h-4" />;
      case "Cloud/DevOps":
        return <Cloud className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans ${
        darkMode
          ? "bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white"
          : "bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white"
      }`}
    >
      <Header
        profile={PROFILE_DATA}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 space-y-16">
        <Hero profile={PROFILE_DATA} darkMode={darkMode} />

        {false && (
          <section>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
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
                <Search
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                    darkMode ? "text-slate-500" : "text-slate-400"
                  }`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search skills or tools..."
                  className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border outline-none transition ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-indigo-500"
                      : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-600"
                  }`}
                />
              </div>
            </div>
          </section>
        )}

        <SkillsSection
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filteredSkills={filteredSkills}
          darkMode={darkMode}
          getCategoryIcon={getCategoryIcon}
          onSelectSkill={setActiveSkill}
        />

        <ExperienceSection
          experience={EXPERIENCE_DATA}
          education={PROFILE_DATA.education}
          darkMode={darkMode}
        />
      </main>

      <Footer profile={PROFILE_DATA} darkMode={darkMode} />

      {activeSkill && (
        <SkillModal
          skill={activeSkill}
          darkMode={darkMode}
          onClose={() => setActiveSkill(null)}
        />
      )}
    </div>
  );
}
