import React from 'react';
import { useSite } from '../context/SiteContext';
import { ContactButton } from './ui/ContactButton';
import { Magnet } from './ui/Magnet';
import { FadeIn } from './ui/FadeIn';

interface HeroSectionProps {
  onOpenPricing?: () => void;
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPricing, onOpenContact }) => {
  const { config, setContactModalOpen } = useSite();
  const { hero, primaryColor } = config;

  const handleNavClick = (href: string) => {
    if (href === '/pricing') {
      onOpenPricing?.();
    } else if (href === '/contact') {
      onOpenContact?.();
    } else if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = href;
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="w-full z-20">
        <nav className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 flex-wrap gap-4">
          {hero.navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(link.href)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading Container */}
      <div className="w-full overflow-hidden flex justify-center z-0 mt-6 sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40} className="w-full text-center px-4">
          <h1 
            className="hero-heading font-black uppercase tracking-tight leading-none w-full"
            style={{
              fontSize: hero.headingFontSizeDesktop 
                ? `${hero.headingFontSizeDesktop}px`
                : 'clamp(3rem, 17.5vw, 20rem)',
              lineHeight: hero.lineHeight ? `${hero.lineHeight}` : '1',
              letterSpacing: hero.letterSpacing ? `${hero.letterSpacing}em` : '-0.02em',
              textAlign: (hero.textAlign as any) || 'center',
              whiteSpace: 'normal',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            {hero.heading || "Hi, i'm jack"}
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait (Centered Absolutely) */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none sm:pointer-events-auto">
        <FadeIn delay={0.6} y={30} className="w-full flex justify-center">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <img
              src={hero.portraitUrl}
              alt="Jack 3D Creator Portrait"
              className="w-full h-auto object-contain drop-shadow-2xl pointer-events-auto select-none"
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex items-end justify-between z-20 flex-wrap gap-4">
        {/* Left Subtext */}
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {hero.subtext}
          </p>
        </FadeIn>

        {/* Right Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton
            label={hero.contactButtonText || 'Contact Me'}
            onClick={onOpenContact || (() => setContactModalOpen(true))}
          />
        </FadeIn>
      </div>
    </section>
  );
};
