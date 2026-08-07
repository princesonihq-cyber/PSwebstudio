import React, { useRef, useState, useEffect } from 'react';
import { useSite } from '../context/SiteContext';

export const MarqueeSection: React.FC = () => {
  const { config } = useSite();
  const gifs = config.marqueeGifs;
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Divide GIFs into two rows
  // Row 1: first 11 images, tripled
  const row1Original = gifs.slice(0, 11);
  const row1 = [...row1Original, ...row1Original, ...row1Original];

  // Row 2: remaining images (e.g. 10), tripled
  const row2Original = gifs.slice(11);
  const row2 = [...row2Original, ...row2Original, ...row2Original];

  const row1Transform = `translate3d(${offset - 200}px, 0px, 0px)`;
  const row2Transform = `translate3d(${-(offset - 200)}px, 0px, 0px)`;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3 w-full">
        {/* Row 1 - Moves RIGHT on scroll */}
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: row1Transform,
            willChange: 'transform',
          }}
        >
          {row1.map((url, idx) => (
            <div
              key={`r1-${idx}`}
              className="flex-shrink-0 w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] rounded-2xl overflow-hidden bg-[#181818] border border-white/5"
            >
              <img
                src={url}
                alt={`3D Work Preview ${idx + 1}`}
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Row 2 - Moves LEFT on scroll */}
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: row2Transform,
            willChange: 'transform',
          }}
        >
          {row2.map((url, idx) => (
            <div
              key={`r2-${idx}`}
              className="flex-shrink-0 w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] rounded-2xl overflow-hidden bg-[#181818] border border-white/5"
            >
              <img
                src={url}
                alt={`3D Work Preview Row 2 ${idx + 1}`}
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
