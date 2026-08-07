import React from 'react';
import { useSite } from '../context/SiteContext';
import { ContactButton } from './ui/ContactButton';
import { FadeIn } from './ui/FadeIn';
import { AnimatedText } from './ui/AnimatedText';

export const AboutSection: React.FC = () => {
  const { config, setContactModalOpen } = useSite();
  const { about, hero } = config;

  return (
    <section id="about" className="relative min-h-screen w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden">
      {/* 4 Decorative Corner 3D Images */}
      {/* Top-Left Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={about.moonIconUrl}
            alt="Moon 3D Decor"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-xl"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={about.object3DUrl}
            alt="Abstract 3D Shape"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain drop-shadow-xl"
          />
        </FadeIn>
      </div>

      {/* Top-Right Lego */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={about.legoIconUrl}
            alt="Lego 3D Decor"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-xl"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={about.group3DUrl}
            alt="3D Group Object"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain drop-shadow-xl"
          />
        </FadeIn>
      </div>

      {/* Main Content Stack */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto my-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight mb-10 sm:mb-14 md:mb-16"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            {about.heading || 'About me'}
          </h2>
        </FadeIn>

        {/* Character-by-character scroll animated text */}
        <div className="max-w-[560px] mx-auto mb-16 sm:mb-20 md:mb-24">
          <AnimatedText
            text={about.paragraph}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed font-sans"
          />
        </div>

        {/* Contact Button */}
        <FadeIn delay={0.2} y={20}>
          <ContactButton
            label={hero.contactButtonText || 'Contact Me'}
            onClick={() => setContactModalOpen(true)}
          />
        </FadeIn>
      </div>
    </section>
  );
};
