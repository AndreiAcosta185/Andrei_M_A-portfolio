import React, { useCallback, useState } from 'react';
import { PixelCursorCanvas, ScrollShootingStars } from './components/PreservedEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DesignSpecsDrawer } from './components/DesignSpecsDrawer';

export default function App() {
  const [requestedCaseStudy, setRequestedCaseStudy] = useState<{
    id: 'citracker' | 'posture-vest';
    nonce: number;
  } | null>(null);
  const [specsOpen, setSpecsOpen] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenCaseStudy = useCallback(
    (id: 'citracker' | 'posture-vest') => {
      scrollToSection('projects');
      setRequestedCaseStudy({ id, nonce: Date.now() });
    },
    [scrollToSection]
  );

  return (
    <div id="top" className="relative min-h-dvh bg-[#07070A] text-[#FAF0CA]">
      {/* Preserved Ambient Shooting Stars & 4px Pixel-Grid Cursor System */}
      <ScrollShootingStars />
      <PixelCursorCanvas />

      {/* Top Navigation */}
      <Navbar onNavigateSection={scrollToSection} />

      {/* Main 6-Section Portfolio Flow */}
      <main className="relative">
        <HeroSection
          onViewProjects={() => scrollToSection('projects')}
          onOpenCaseStudy={handleOpenCaseStudy}
          onContactClick={() => scrollToSection('contact')}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection requestedCaseStudy={requestedCaseStudy} />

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
