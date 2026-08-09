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
import { PricingPage } from './components/PricingPage';
import { ContactPage } from './components/ContactPage';

type PageType = 'home' | 'pricing' | 'contact' | 'admin';

const MainPortfolio: React.FC<{ 
  onOpenAdmin: () => void;
  onOpenPricing: () => void;
  onOpenContact: () => void;
}> = ({ onOpenAdmin, onOpenPricing, onOpenContact }) => {
  return (
    <main className="w-full bg-[#0C0C0C] text-[#D7E2EA] font-sans overflow-x-clip min-h-screen">
      <HeroSection onOpenPricing={onOpenPricing} onOpenContact={onOpenContact} />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <FooterSection onOpenAdmin={onOpenAdmin} onOpenPricing={onOpenPricing} onOpenContact={onOpenContact} />
      <ContactModal />
    </main>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() => {
    const path = window.location.pathname;
    if (path === '/pricing') return 'pricing';
    if (path === '/contact') return 'contact';
    if (path === '/admin') return 'admin';
    return 'home';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/pricing') setCurrentPage('pricing');
      else if (path === '/contact') setCurrentPage('contact');
      else if (path === '/admin') setCurrentPage('admin');
      else setCurrentPage('home');
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    const path = page === 'home' ? '/' : `/${page}`;
    window.history.pushState(null, '', path);
  };

  const closeCurrentPage = () => {
    navigateTo('home');
  };

  return (
    <SiteProvider>
      {currentPage === 'pricing' ? (
        <PricingPage onClose={closeCurrentPage} onContactClick={() => navigateTo('contact')} />
      ) : currentPage === 'contact' ? (
        <ContactPage onClose={closeCurrentPage} />
      ) : currentPage === 'admin' ? (
        <AdminDashboard onCloseAdmin={closeCurrentPage} />
      ) : (
        <MainPortfolio 
          onOpenAdmin={() => navigateTo('admin')}
          onOpenPricing={() => navigateTo('pricing')}
          onOpenContact={() => navigateTo('contact')}
        />
      )}
    </SiteProvider>
  );
}
