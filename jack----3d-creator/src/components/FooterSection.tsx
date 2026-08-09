import React from 'react';
import { useSite } from '../context/SiteContext';
import { ArrowUp } from 'lucide-react';

interface FooterSectionProps {
  onOpenAdmin?: () => void;
  onOpenPricing?: () => void;
  onOpenContact?: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenAdmin, onOpenPricing, onOpenContact }) => {
  const { config, setContactModalOpen } = useSite();
  const { contactDetails, socialLinks } = config;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-[#0C0C0C] text-[#D7E2EA] pt-16 pb-12 px-6 md:px-10 border-t border-white/10 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Top Call to Action */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-white/10">
          <div>
            <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight">
              Ready to start?
            </h3>
            <p className="text-white/60 text-sm sm:text-base uppercase tracking-wider mt-2">
              {contactDetails.email}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenContact || (() => setContactModalOpen(true))}
              className="px-8 py-3.5 rounded-full border border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 font-medium uppercase tracking-widest text-sm transition-colors cursor-pointer"
            >
              Get in Touch
            </button>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-3.5 rounded-full border border-white/20 hover:border-white text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Middle Links & Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-4">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Location</h4>
            <p className="text-sm font-medium uppercase text-white/80">{contactDetails.location}</p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Status</h4>
            <p className="text-sm font-medium uppercase text-[#B600A8]">{contactDetails.availability}</p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Socials</h4>
            <div className="flex flex-col gap-1.5">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors uppercase font-light"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Services</h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenPricing}
                className="text-sm text-white/70 hover:text-white transition-colors uppercase font-light text-left"
              >
                View Pricing
              </button>
              <button
                onClick={onOpenContact || (() => setContactModalOpen(true))}
                className="text-sm text-white/70 hover:text-white transition-colors uppercase font-light text-left"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest pt-8 border-t border-white/5 gap-4">
          <span>&copy; {new Date().getFullYear()} {config.siteName}. All Rights Reserved.</span>
          <span>Crafted for 3D & Digital Excellence</span>
        </div>
      </div>
    </footer>
  );
};
