import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const ContactModal: React.FC = () => {
  const { contactModalOpen, setContactModalOpen, config } = useSite();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactModalOpen(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2500);
  };

  return (
    <AnimatePresence>
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-[#141414] border border-[#2A2E35] rounded-3xl p-6 sm:p-8 text-[#D7E2EA] shadow-2xl overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={() => setContactModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#B600A8] animate-bounce" />
                <h3 className="text-2xl font-bold uppercase tracking-wider text-white">Message Sent!</h3>
                <p className="text-white/70 text-sm max-w-xs">
                  Thank you for reaching out. Jack will get back to you shortly.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight hero-heading mb-2">
                  Let's Create Together
                </h3>
                <p className="text-white/60 text-xs sm:text-sm uppercase tracking-wider mb-6">
                  {config.contactDetails.availability || 'Available for Q3/Q4 Projects'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/70 mb-1 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#B600A8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/70 mb-1 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#B600A8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/70 mb-1 font-medium">
                      Project Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your 3D modeling, rendering, or web design project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#B600A8] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-4 rounded-xl font-medium uppercase tracking-widest text-white transition-all cursor-pointer flex items-center justify-center gap-2"
                    style={{
                      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25)',
                    }}
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
