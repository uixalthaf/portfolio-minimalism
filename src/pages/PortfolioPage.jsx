import React from "react";
import ArticlesSection from "../components/sections/ArticlesSection";
import ContactSection from "../components/sections/ContactSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import SkillsSection from "../components/sections/SkillsSection";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

export default function PortfolioPage({ theme, onToggleTheme }) {
  return (
    <div className="page page-load">
      <header className="portfolio-header">
        <a className="brand" href={import.meta.env.BASE_URL}>althaf.dev</a>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ArticlesSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
