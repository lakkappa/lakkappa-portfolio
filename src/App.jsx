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
