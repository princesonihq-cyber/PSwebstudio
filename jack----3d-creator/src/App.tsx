import React, { useState, useEffect } from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { AdminDashboard } from './admin/AdminDashboard';

const MainPortfolio: React.FC<{ onOpenAdmin: () => void }> = ({ onOpenAdmin }) => {
  return (
    <main className="w-full bg-[#0C0C0C] text-[#D7E2EA] font-sans overflow-x-clip min-h-screen">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <FooterSection onOpenAdmin={onOpenAdmin} />
      <ContactModal />
    </main>
  );
};

export default function App() {
  const [showAdmin, setShowAdmin] = useState<boolean>(() => {
    return window.location.pathname === '/admin' || window.location.hash === '#admin';
  });

  useEffect(() => {
    const handlePopState = () => {
      setShowAdmin(window.location.pathname === '/admin' || window.location.hash === '#admin');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openAdmin = () => {
    setShowAdmin(true);
    window.history.pushState(null, '', '/admin');
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    window.history.pushState(null, '', '/');
  };

  return (
    <SiteProvider>
      {showAdmin ? (
        <AdminDashboard onCloseAdmin={closeAdmin} />
      ) : (
        <MainPortfolio onOpenAdmin={openAdmin} />
      )}
    </SiteProvider>
  );
}
