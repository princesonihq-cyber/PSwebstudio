import React, { useState } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { supabase } from '../lib/supabase';

const WEBSITE_TYPES = [
  'Personal portfolio',
  'Business / company website',
  'Dental / healthcare clinic',
  'Restaurant / café website',
  'E-commerce store',
  'Booking / appointment website',
  'Real-estate website',
  'SaaS / web application',
  'Other / custom project',
];

const BUDGET_OPTIONS = [
  'Under $300',
  '$300 - $700',
  '$700 - $1,500',
  '$1,500 - $3,000',
  '$3,000+',
  'Not sure — need guidance',
];

interface ContactPageProps {
  onClose?: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    country: '',
    websiteType: [] as string[],
    budget: '',
    launchDate: '',
    projectDescription: '',
    existingWebsite: '',
    preferredContact: 'email',
    agreedToContact: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      websiteType: prev.websiteType.includes(value)
        ? prev.websiteType.filter((t) => t !== value)
        : [...prev.websiteType, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setValidationError('');

    // Validation
    if (!formData.fullName.trim()) {
      setValidationError('Full name is required');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setValidationError('Valid email is required');
      return;
    }
    if (formData.websiteType.length === 0) {
      setValidationError('Please select at least one website type');
      return;
    }
    if (!formData.budget) {
      setValidationError('Please select a budget range');
      return;
    }
    if (!formData.projectDescription.trim()) {
      setValidationError('Please describe your project');
      return;
    }
    if (!formData.agreedToContact) {
      setValidationError('Please agree to be contacted');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.from('enquiries').insert([
        {
          full_name: formData.fullName,
          email: formData.email,
          company: formData.company || null,
          phone: formData.phone || null,
          country: formData.country || null,
          website_type: formData.websiteType,
          budget: formData.budget,
          launch_date: formData.launchDate || null,
          project_description: formData.projectDescription,
          existing_website: formData.existingWebsite || null,
          preferred_contact: formData.preferredContact,
          agreed_to_contact: true,
          status: 'new',
        },
      ]);

      if (error) {
        throw error;
      }

      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        company: '',
        phone: '',
        country: '',
        websiteType: [],
        budget: '',
        launchDate: '',
        projectDescription: '',
        existingWebsite: '',
        preferredContact: 'email',
        agreedToContact: false,
      });

      setTimeout(() => {
        setSuccess(false);
        onClose?.();
      }, 3000);
    } catch (err) {
      setError('Failed to submit enquiry. Please try again.');
      console.error('Enquiry submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="w-full bg-[#0C0C0C] text-[#D7E2EA] min-h-screen flex items-center justify-center p-6">
        <FadeIn className="text-center max-w-md">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
          <p className="text-white/70 mb-2">Your project enquiry has been received.</p>
          <p className="text-sm text-white/50">I'll review your details and reply within 1–2 business days.</p>
        </FadeIn>
      </main>
    );
  }

  return (
    <main className="w-full bg-[#0C0C0C] text-[#D7E2EA] min-h-screen overflow-x-clip">
      {/* Header */}
      <div className="w-full border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-8 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">Project Enquiry</h1>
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
      <div className="max-w-4xl mx-auto px-6 md:px-10 py-16">
        <FadeIn delay={0} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 tracking-tight">
            Tell me about your project
          </h2>
          <p className="text-white/60 text-lg">
            Fill in the details below, and I'll get back to you with a custom proposal and timeline.
          </p>
        </FadeIn>

        {/* Errors */}
        {(error || validationError) && (
          <FadeIn delay={0.1} className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-200 text-sm">{error || validationError}</p>
          </FadeIn>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Row 1: Name & Email */}
          <FadeIn delay={0.15} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Your full name"
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
          </FadeIn>

          {/* Row 2: Company & Phone */}
          <FadeIn delay={0.2} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Company / Brand (Optional)
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Your company name"
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                WhatsApp / Phone (Optional)
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
          </FadeIn>

          {/* Country */}
          <FadeIn delay={0.25} className="">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Country / Timezone
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                placeholder="e.g., India (IST)"
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
          </FadeIn>

          {/* Website Type */}
          <FadeIn delay={0.3}>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-4 font-semibold">
                What type of website do you need? *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEBSITE_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.websiteType.includes(type)}
                      onChange={() => handleCheckboxChange(type)}
                      className="w-5 h-5 rounded border-white/20 accent-[#B600A8] cursor-pointer"
                    />
                    <span className="text-sm text-white/80">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Budget & Launch Date */}
          <FadeIn delay={0.35} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Estimated Budget *
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors text-sm appearance-none cursor-pointer"
              >
                <option value="">Select a budget range</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Target Launch Date
              </label>
              <input
                type="date"
                name="launchDate"
                value={formData.launchDate}
                onChange={handleInputChange}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
          </FadeIn>

          {/* Project Description */}
          <FadeIn delay={0.4}>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Tell me about your project *
              </label>
              <textarea
                name="projectDescription"
                value={formData.projectDescription}
                onChange={handleInputChange}
                placeholder="Describe your project, goals, target audience, and any specific features you need..."
                rows={6}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm resize-none"
              />
            </div>
          </FadeIn>

          {/* Existing Website & Contact Preference */}
          <FadeIn delay={0.45} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Existing Website URL (Optional)
              </label>
              <input
                type="url"
                name="existingWebsite"
                value={formData.existingWebsite}
                onChange={handleInputChange}
                placeholder="https://..."
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/60 mb-3 font-semibold">
                Preferred Contact Method
              </label>
              <select
                name="preferredContact"
                value={formData.preferredContact}
                onChange={handleInputChange}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors text-sm appearance-none cursor-pointer"
              >
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="call">Phone Call</option>
              </select>
            </div>
          </FadeIn>

          {/* Consent */}
          <FadeIn delay={0.5}>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreedToContact}
                onChange={(e) => setFormData((prev) => ({ ...prev, agreedToContact: e.target.checked }))}
                className="w-5 h-5 rounded border-white/20 accent-[#B600A8] cursor-pointer mt-1 flex-shrink-0"
              />
              <span className="text-xs text-white/70">
                I agree to be contacted about this enquiry. You can reach out via my preferred contact method above.
              </span>
            </label>
          </FadeIn>

          {/* Submit Button */}
          <FadeIn delay={0.55} className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl font-bold uppercase tracking-widest text-white transition-all disabled:opacity-50"
              style={{
                background: loading
                  ? '#555'
                  : 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              }}
            >
              {loading ? 'Sending...' : 'Send Enquiry'}
            </button>
            <p className="text-xs text-white/40 text-center mt-4 uppercase tracking-widest">
              I'll respond within 1–2 business days
            </p>
          </FadeIn>
        </form>
      </div>
    </main>
  );
};
