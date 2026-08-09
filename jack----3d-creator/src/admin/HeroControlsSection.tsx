import React from 'react';
import { useSite } from '../context/SiteContext';
import { Save, RefreshCw } from 'lucide-react';

export const HeroControlsSection: React.FC<{ onSave?: () => void }> = ({ onSave }) => {
  const { config, updateHero } = useSite();
  const { hero, primaryColor } = config;

  const handleChange = (field: string, value: any) => {
    updateHero({ [field]: value } as any);
    onSave?.();
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-bold uppercase tracking-wider mb-6">Hero Heading Controls</h3>

        {/* Heading Text - Multiline */}
        <div className="mb-6">
          <label className="block text-xs uppercase tracking-widest text-white/60 mb-2 font-semibold">
            Hero Heading Text
          </label>
          <textarea
            value={hero.heading}
            onChange={(e) => handleChange('heading', e.target.value)}
            rows={4}
            className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm resize-none"
            placeholder="Enter your hero heading here (supports multiple lines)"
          />
          <p className="text-xs text-white/40 mt-2">Supports multiple lines with Enter key</p>
        </div>

        {/* Font Sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/60 mb-2 font-semibold">
              Desktop Font Size (px)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={hero.headingFontSizeDesktop || 280}
                onChange={(e) => handleChange('headingFontSizeDesktop', parseInt(e.target.value))}
                className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 text-sm"
                min="100"
                max="500"
              />
              <span className="text-xs text-white/50">px</span>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-white/60 mb-2 font-semibold">
              Mobile Font Size (px)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={hero.headingFontSizeMobile || 120}
                onChange={(e) => handleChange('headingFontSizeMobile', parseInt(e.target.value))}
                className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 text-sm"
                min="50"
                max="300"
              />
              <span className="text-xs text-white/50">px</span>
            </div>
          </div>
        </div>

        {/* Line Height & Letter Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/60 mb-2 font-semibold">
              Line Height
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={hero.lineHeight || 1}
                onChange={(e) => handleChange('lineHeight', parseFloat(e.target.value))}
                step="0.1"
                className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 text-sm"
                min="0.8"
                max="2"
              />
              <span className="text-xs text-white/50">(1 = normal)</span>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-white/60 mb-2 font-semibold">
              Letter Spacing
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={hero.letterSpacing || -0.02}
                onChange={(e) => handleChange('letterSpacing', parseFloat(e.target.value))}
                step="0.01"
                className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 text-sm"
                min="-0.1"
                max="0.1"
              />
              <span className="text-xs text-white/50">em</span>
            </div>
          </div>
        </div>

        {/* Text Alignment */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
            Text Alignment
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['left', 'center', 'right'].map((align) => (
              <button
                key={align}
                onClick={() => handleChange('textAlign', align)}
                className={`py-2.5 px-4 rounded-lg uppercase text-xs font-semibold tracking-wider transition-all ${
                  hero.textAlign === align
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                }`}
                style={
                  hero.textAlign === align
                    ? { backgroundColor: primaryColor, color: 'white' }
                    : {}
                }
              >
                {align}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="p-6 bg-[#141414] border border-white/10 rounded-xl">
        <p className="text-xs uppercase tracking-widest text-white/40 mb-4">Preview</p>
        <h1
          style={{
            fontSize: `${hero.headingFontSizeDesktop || 280}px`,
            lineHeight: hero.lineHeight || 1,
            letterSpacing: `${hero.letterSpacing || -0.02}em`,
            textAlign: (hero.textAlign as any) || 'center',
            color: '#D7E2EA',
            fontWeight: 900,
            textTransform: 'uppercase',
            wordWrap: 'break-word',
            whiteSpace: 'normal',
            overflow: 'hidden',
            maxHeight: '400px',
          }}
          className="font-black uppercase tracking-tight"
        >
          {hero.heading || "Hi, i'm jack"}
        </h1>
      </div>
    </div>
  );
};
