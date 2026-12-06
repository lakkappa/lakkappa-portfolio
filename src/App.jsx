import React, { useEffect, useState } from "react";
import { Code2, Server, Palette, Cloud, Layers, ArrowUp } from "lucide-react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import Footer from "./components/Footer.jsx";
import SkillModal from "./components/SkillModal.jsx";
import portfolioData from "./data/portfolio.json";

const { profile: PROFILE_DATA, experience: EXPERIENCE_DATA, skills: SKILLS_DATA, categories: CATEGORIES } = portfolioData;

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = window.localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSkill, setActiveSkill] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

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
      className={`min-h-screen transition-colors duration-300 font-sans overflow-hidden ${
        darkMode
          ? "app-shell bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white"
          : "app-shell-light bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white"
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

      {/* Back to Top Button */}
      {scrollProgress > 0 && (
        <div className="fixed bottom-4 right-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`p-3 rounded-full transition-all duration-300 ${
              darkMode
                ? "bg-indigo-500 text-white shadow-md"
                : "bg-indigo-100 text-indigo-700"
            }`}
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="fixed top-0 left-0 z-[60] h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 transition-[width]" style={{ width: `${scrollProgress}%` }} />
    </div>
  );
}
