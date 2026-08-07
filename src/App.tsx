import React, { useState } from 'react';
import { BackgroundPattern } from '@/components/layout/BackgroundPattern';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { AboutAndSkills } from '@/components/sections/AboutAndSkills';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Certifications } from '@/components/sections/Certifications';
import { BlogAndContact } from '@/components/sections/BlogAndContact';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { ProjectModal } from '@/components/modals/ProjectModal';
import { ResumeModal } from '@/components/modals/ResumeModal';
import { SkillModal } from '@/components/modals/SkillModal';
import { AboutModal } from '@/components/modals/AboutModal';
import { AIAssistantWidget } from '@/components/ui/AIAssistantWidget';
import { Project } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useActiveSection } from '@/hooks/useActiveSection';

const SECTION_IDS = ['home', 'about', 'projects', 'certifications', 'skills', 'contact'];

export default function App() {
  const { theme, isDarkMode, toggleDarkMode } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isSkillsModalOpen, setIsSkillsModalOpen] = useState<boolean>(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState<boolean>(false);

  const handleOpenContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#f1f5f9] dark:bg-[#0b0f17] text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      
      {/* Background Pattern */}
      <BackgroundPattern />

      {/* Header Navigation */}
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        theme={theme}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onOpenContact={handleOpenContact} />
        
        <AboutAndSkills
          onOpenAboutModal={() => setIsAboutModalOpen(true)}
          onOpenSkillsModal={() => setIsSkillsModalOpen(true)}
        />

        <FeaturedProjects
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <Certifications />

        <BlogAndContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggleDarkMode={toggleDarkMode}
        onOpenResume={() => setIsResumeOpen(true)}
        theme={theme}
        isDarkMode={isDarkMode}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <SkillModal
        isOpen={isSkillsModalOpen}
        onClose={() => setIsSkillsModalOpen(false)}
      />

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
      />

      {/* Floating Executive AI Assistant */}
      <AIAssistantWidget
        isOpenExternal={isAIAssistantOpen}
        onCloseExternal={() => setIsAIAssistantOpen(false)}
      />
    </div>
  );
}
