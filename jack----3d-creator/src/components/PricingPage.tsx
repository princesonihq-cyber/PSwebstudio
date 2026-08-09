import React from 'react';
import { useSite } from '../context/SiteContext';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

interface PricingPageProps {
  onClose?: () => void;
  onContactClick?: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onClose, onContactClick }) => {
  const { config, setContactModalOpen } = useSite();
  const { pricing = [], primaryColor } = config;

  const handleCTA = (pkg: any) => {
    if (pkg.ctaLink === '/contact' || !pkg.startingPrice || pkg.startingPrice === 0) {
      onContactClick?.() || setContactModalOpen(true);
    }
  };

  return (
    <main className="w-full bg-[#0C0C0C] text-[#D7E2EA] min-h-screen overflow-x-clip">
      {/* Header */}
      <div className="w-full border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">Pricing</h1>
          {onClose && (
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
        {/* Intro */}
        <FadeIn delay={0} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-4 tracking-tight">
            Transparent Pricing for Web Excellence
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg">
            Clear packages for every stage of your project. All pricing is starting at — final scope and timeline discussed during consultation.
          </p>
        </FadeIn>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pricing.map((pkg, idx) => (
            <FadeIn key={pkg.id} delay={idx * 0.1}>
              <div
                className={`relative rounded-2xl p-8 h-full flex flex-col backdrop-blur-sm transition-all duration-300 ${
                  pkg.isPopular
                    ? 'border-2 scale-105 md:scale-100'
                    : 'border border-white/10 hover:border-white/20'
                }`}
                style={
                  pkg.isPopular
                    ? {
                        background: `linear-gradient(135deg, ${primaryColor}15 0%, ${primaryColor}08 100%)`,
                        borderColor: primaryColor,
                      }
                    : { background: 'linear-gradient(135deg, #141414 0%, #0F0F0F 100%)' }
                }
              >
                {pkg.isPopular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs uppercase tracking-widest font-bold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold uppercase tracking-wider mb-2">{pkg.name}</h3>
                  <p className="text-sm text-white/50">{pkg.description}</p>
                </div>

                <div className="mb-8">
                  {pkg.startingPrice > 0 ? (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black">${pkg.startingPrice}</span>
                        <span className="text-sm text-white/50">/project</span>
                      </div>
                      <p className="text-xs text-white/40 mt-2">Starting at • Final price depends on scope</p>
                    </>
                  ) : (
                    <div className="text-2xl font-bold uppercase tracking-wide">Custom Quote</div>
                  )}
                </div>

                <div className="flex-1 mb-8">
                  <ul className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 flex-shrink-0"
                          style={{ color: primaryColor }}
                        />
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleCTA(pkg)}
                  className="w-full py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition-all duration-200"
                  style={
                    pkg.isPopular
                      ? {
                          background: `linear-gradient(123deg, #18011F 7%, ${primaryColor} 37%, #7621B0 72%, #BE4C00 100%)`,
                          color: 'white',
                        }
                      : {
                          background: 'transparent',
                          border: `1px solid ${primaryColor}`,
                          color: primaryColor,
                        }
                  }
                >
                  {pkg.ctaText || 'Get Started'}
                </button>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* FAQ Section */}
        <FadeIn delay={0.4} className="bg-[#141414] rounded-2xl p-8 md:p-12 border border-white/10">
          <h3 className="text-2xl md:text-3xl font-bold uppercase mb-8 tracking-wider">
            Common Questions
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">What's included in each package?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Each package includes design, development, responsiveness, and deployment. Specific features are customized based on your project needs.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">How long does a project take?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Timeline depends on scope and complexity. Starter projects typically take 1-2 weeks; larger projects 4-8 weeks. We'll provide a precise estimate during consultation.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">Do you offer revisions?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Yes! Each package includes a specific number of revision rounds. Additional revisions can be added at a reasonable cost.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">What about hosting and maintenance?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                We can recommend reliable hosting options or assist with setup. Ongoing maintenance and hosting costs vary based on your needs and are billed separately.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">Can I upgrade or customize a package?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Absolutely! These packages are starting points. Every project is unique, and we're happy to discuss custom configurations and pricing.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">What do I need to provide?</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Brand guidelines, content (copy, images, videos), project goals, and target audience details. We'll guide you through this process during our initial consultation.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.5} className="text-center mt-20">
          <button
            onClick={() => onContactClick?.() || setContactModalOpen(true)}
            className="px-10 py-4 rounded-full text-white font-bold uppercase tracking-widest text-sm transition-all"
            style={{
              background: `linear-gradient(123deg, #18011F 7%, ${primaryColor} 37%, #7621B0 72%, #BE4C00 100%)`,
            }}
          >
            Get a Custom Quote Today
          </button>
          <p className="text-white/40 text-xs mt-4 uppercase tracking-widest">
            No obligation • Free consultation • Let's discuss your project
          </p>
        </FadeIn>
      </div>
    </main>
  );
};
