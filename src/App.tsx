import React, { useCallback, useState } from 'react';
import { PixelCursorCanvas, ScrollShootingStars } from './components/PreservedEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ResumeSection } from './components/ResumeSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DesignSpecsDrawer } from './components/DesignSpecsDrawer';

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<'citracker' | 'posture-vest'>('citracker');
  const [specsOpen, setSpecsOpen] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenCaseStudy = useCallback(
    (id: 'citracker' | 'posture-vest') => {
      setActiveCaseStudy(id);
      scrollToSection('case-studies');
    },
    [scrollToSection]
  );

  return (
    <div id="top" className="relative min-h-dvh bg-[#09090B] text-[#F4F1EA]">
      {/* Preserved Ambient Shooting Stars & 4px Pixel-Grid Cursor System */}
      <ScrollShootingStars />
      <PixelCursorCanvas />

      {/* Top Navigation */}
      <Navbar onNavigateSection={scrollToSection} />

      {/* Main 8-Section Portfolio Flow */}
      <main className="relative">
        <HeroSection
          onViewProjects={() => scrollToSection('projects')}
          onOpenCaseStudy={handleOpenCaseStudy}
          onDownloadResume={() => scrollToSection('resume')}
          onContactClick={() => scrollToSection('contact')}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection onOpenCaseStudy={handleOpenCaseStudy} />

        <CaseStudiesSection
          activeStudyId={activeCaseStudy}
          onSelectStudy={setActiveCaseStudy}
        />

        <ResumeSection onWorkWithMe={() => scrollToSection('contact')} />

        <CertificationsSection />

        <ContactSection />
      </main>

      <Footer
        onOpenSpecs={() => setSpecsOpen(true)}
        onBackToTop={() => scrollToSection('home')}
      />

      <DesignSpecsDrawer open={specsOpen} onClose={() => setSpecsOpen(false)} />
    </div>
  );
}
