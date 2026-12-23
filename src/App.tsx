import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ClientServicesSection } from './components/ClientServicesSection';
import { ContactSection } from './components/ContactSection';
import { CreativeBrandsSection } from './components/CreativeBrandsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroLoader } from './components/IntroLoader';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Navbar } from './components/Navbar';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ProjectsSection } from './components/ProjectsSection';
import { RecruiterBriefModal } from './components/RecruiterBriefModal';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [recruiterBriefOpen, setRecruiterBriefOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#recruiter-brief') {
        setRecruiterBriefOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <IntroLoader onComplete={handleIntroComplete} />

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenRecruiterBrief={() => setRecruiterBriefOpen(true)}
        />

        <main>
          <Hero
            ready={introComplete}
            onOpenRecruiterBrief={() => setRecruiterBriefOpen(true)}
          />
          <MarqueeBanner />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CreativeBrandsSection />
          <ExpertiseSection />
          <AboutSection />
          <ExperienceSection />
          <ClientServicesSection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectDossierModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />

        <RecruiterBriefModal
          open={recruiterBriefOpen}
          onClose={() => setRecruiterBriefOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
