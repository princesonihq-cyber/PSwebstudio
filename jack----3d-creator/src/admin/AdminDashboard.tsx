import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import {
  Lock,
  LogOut,
  Layout,
  FileText,
  Briefcase,
  Layers,
  Image as ImageIcon,
  Save,
  Plus,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Globe,
  Settings,
  CheckCircle2,
  Upload,
  RefreshCw,
  ExternalLink,
  DollarSign,
  Users,
  Mail,
} from 'lucide-react';
import { HeroControlsSection } from './HeroControlsSection';
import { SocialLinksSection } from './SocialLinksSection';
import { PricingManagementSection } from './PricingManagementSection';
import { EnquiriesManagementSection } from './EnquiriesManagementSection';

interface AdminDashboardProps {
  onCloseAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onCloseAdmin }) => {
  const {
    config,
    updateConfig,
    resetConfig,
    updateHero,
    updateAbout,
    addProject,
    updateProject,
    deleteProject,
    duplicateProject,
    toggleHideProject,
    reorderProjects,
    addService,
    updateService,
    deleteService,
    addMarqueeGif,
    removeMarqueeGif,
    updateMarqueeGif,
    addPricingPackage,
    updatePricingPackage,
    deletePricingPackage,
    addSocialLink,
    updateSocialLink,
    deleteSocialLink,
  } = useSite();

  // Login authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('jack_admin_auth') === 'true';
  });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<
    'overview' | 'hero' | 'about' | 'services' | 'projects' | 'marquee' | 'pricing' | 'social' | 'enquiries' | 'contact' | 'export'
  >('overview');

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim() === 'princesonihq@gmail.com' && passwordInput === 'Soniji@1234') {
      setIsAuthenticated(true);
      sessionStorage.setItem('jack_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid Email or Password. Please check credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('jack_admin_auth');
  };

  const showSaveNotification = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // Helper function to read file as base64 URL
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (base64Url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result) {
        onSuccess(reader.result as string);
        showSaveNotification();
      }
    };
    reader.readAsDataURL(file);
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C0C0C] text-[#D7E2EA]">
        <div className="w-full max-w-md bg-[#141414] border border-[#2A2E35] rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-4 rounded-2xl bg-[#B600A8]/20 border border-[#B600A8]/40 mb-4 text-[#B600A8]">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">Admin CMS Login</h2>
            <p className="text-white/60 text-xs mt-1">Manage all content, media, projects & source code</p>
          </div>

          {loginError && (
            <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/70 mb-1 font-medium">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="princesonihq@gmail.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#B600A8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-white/70 mb-1 font-medium">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#B600A8] text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-medium uppercase tracking-widest text-white transition-all cursor-pointer mt-2"
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              }}
            >
              Unlock Dashboard
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center text-xs text-white/40">
            <span>Jack -- 3D Creator</span>
            <button onClick={onCloseAdmin} className="hover:text-white transition-colors underline">
              Return to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex bg-[#080808] text-[#D7E2EA] overflow-hidden select-none">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#101010] border-r border-[#222222] flex flex-col justify-between shrink-0">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-[#222222] flex items-center justify-between">
            <div>
              <h1 className="font-bold text-white uppercase text-base tracking-wider">Jack CMS</h1>
              <p className="text-[10px] text-white/50 uppercase tracking-widest">Admin Control Center</p>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-1 text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'overview'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('hero')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'hero'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Hero & Branding</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'about'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>About Section</span>
            </button>

            <button
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'services'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Services</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'projects'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Projects ({config.projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('marquee')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'marquee'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Marquee GIFs ({config.marqueeGifs.length})</span>
            </button>

            <div className="px-4 py-2">
              <p className="text-xs uppercase tracking-widest text-white/30 font-bold">Business</p>
            </div>

            <button
              onClick={() => setActiveTab('pricing')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'pricing'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              <span>Pricing Packages ({(config.pricing || []).length})</span>
            </button>

            <button
              onClick={() => setActiveTab('enquiries')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'enquiries'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Project Enquiries</span>
            </button>

            <button
              onClick={() => setActiveTab('social')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'social'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Social Links ({config.socialLinks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('contact')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeTab === 'contact'
                  ? 'bg-[#B600A8] text-white font-medium'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Contact & SEO</span>
            </button>
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-[#222222] space-y-2">
          <button
            onClick={onCloseAdmin}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto bg-[#0C0C0C]">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-[#121212]/90 backdrop-blur-md border-b border-[#222222] px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider text-white">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'hero' && 'Hero Section & Site Branding'}
              {activeTab === 'about' && 'About Section Management'}
              {activeTab === 'services' && 'Services Offered'}
              {activeTab === 'projects' && 'Projects & Case Studies'}
              {activeTab === 'marquee' && '3D Work Marquee GIFs'}
              {activeTab === 'pricing' && 'Pricing Packages'}
              {activeTab === 'enquiries' && 'Project Enquiries'}
              {activeTab === 'social' && 'Social Links Management'}
              {activeTab === 'contact' && 'Contact Details, Socials & SEO'}
              {activeTab === 'export' && 'Source Code ZIP & Vercel Export'}
            </h2>
            <p className="text-xs text-white/50">Changes update instantly on your live portfolio</p>
          </div>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> Changes saved!
              </span>
            )}
          </div>
        </header>

        {/* Tab Contents */}
        <div className="p-8 max-w-5xl mx-auto w-full space-y-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Quick stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#141414] border border-[#222222] rounded-2xl p-5">
                  <span className="text-xs uppercase text-white/50">Total Projects</span>
                  <p className="text-3xl font-black text-white mt-1">{config.projects.length}</p>
                </div>
                <div className="bg-[#141414] border border-[#222222] rounded-2xl p-5">
                  <span className="text-xs uppercase text-white/50">Services Listed</span>
                  <p className="text-3xl font-black text-white mt-1">{config.services.length}</p>
                </div>
                <div className="bg-[#141414] border border-[#222222] rounded-2xl p-5">
                  <span className="text-xs uppercase text-white/50">Marquee GIFs</span>
                  <p className="text-3xl font-black text-white mt-1">{config.marqueeGifs.length}</p>
                </div>
                <div className="bg-[#141414] border border-[#222222] rounded-2xl p-5">
                  <span className="text-xs uppercase text-white/50">Status</span>
                  <p className="text-sm font-bold text-emerald-400 mt-2">Vercel Export Ready</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-[#141414] border border-[#222222] rounded-3xl p-6 space-y-4">
                <h3 className="text-base font-bold uppercase text-white tracking-wider">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  <button
                    onClick={() => setActiveTab('projects')}
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all"
                  >
                    <Briefcase className="w-5 h-5 text-[#B600A8] mb-2" />
                    <div className="font-semibold text-white">Manage Projects</div>
                    <p className="text-white/50 mt-0.5">Add, edit, duplicate or reorder 3D work cards</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('hero')}
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all"
                  >
                    <FileText className="w-5 h-5 text-[#B600A8] mb-2" />
                    <div className="font-semibold text-white">Update Hero Text & Image</div>
                    <p className="text-white/50 mt-0.5">Change portrait photo and main title</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('export')}
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all"
                  >
                    <Download className="w-5 h-5 text-amber-400 mb-2" />
                    <div className="font-semibold text-amber-300">Export Full Source Code</div>
                    <p className="text-white/50 mt-0.5">Download Vercel ZIP package anytime</p>
                  </button>
                </div>
              </div>

              {/* Reset Default Data */}
              <div className="bg-[#141414] border border-red-500/20 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider">Reset Content to Defaults</h4>
                  <p className="text-xs text-white/50 mt-1">Restore original template text, GIFs, and images</p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all content to default settings?')) {
                      resetConfig();
                      showSaveNotification();
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Reset Defaults
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: HERO & BRANDING */}
          {activeTab === 'hero' && (
            <div className="space-y-6 bg-[#141414] border border-[#222222] rounded-3xl p-6">
              <h3 className="text-base font-bold uppercase text-white tracking-wider">Hero Section Settings</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                    Website / Brand Title
                  </label>
                  <input
                    type="text"
                    value={config.siteName}
                    onChange={(e) => {
                      updateConfig({ siteName: e.target.value });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                    Hero Main Heading
                  </label>
                  <input
                    type="text"
                    value={config.hero.heading}
                    onChange={(e) => {
                      updateHero({ heading: e.target.value });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                  Hero Subtext / Tagline
                </label>
                <textarea
                  rows={2}
                  value={config.hero.subtext}
                  onChange={(e) => {
                    updateHero({ subtext: e.target.value });
                    showSaveNotification();
                  }}
                  className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                  Contact Button Label
                </label>
                <input
                  type="text"
                  value={config.hero.contactButtonText}
                  onChange={(e) => {
                    updateHero({ contactButtonText: e.target.value });
                    showSaveNotification();
                  }}
                  className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              {/* Hero Portrait Image */}
              <div className="pt-4 border-t border-white/10">
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-2 font-medium">
                  Hero Center Portrait Image
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-32 h-40 rounded-xl bg-[#0C0C0C] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={config.hero.portraitUrl}
                      alt="Hero Portrait Preview"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-3 flex-1 w-full">
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={config.hero.portraitUrl}
                      onChange={(e) => {
                        updateHero({ portraitUrl: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                    />

                    <div className="flex items-center gap-3">
                      <label className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload From Device</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleFileUpload(e, (base64) => updateHero({ portraitUrl: base64 }))
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ABOUT SECTION */}
          {activeTab === 'about' && (
            <div className="space-y-6 bg-[#141414] border border-[#222222] rounded-3xl p-6">
              <h3 className="text-base font-bold uppercase text-white tracking-wider">About Section Content & 3D Icons</h3>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                  Section Heading
                </label>
                <input
                  type="text"
                  value={config.about.heading}
                  onChange={(e) => {
                    updateAbout({ heading: e.target.value });
                    showSaveNotification();
                  }}
                  className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1 font-medium">
                  About Paragraph Text
                </label>
                <textarea
                  rows={4}
                  value={config.about.paragraph}
                  onChange={(e) => {
                    updateAbout({ paragraph: e.target.value });
                    showSaveNotification();
                  }}
                  className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm leading-relaxed"
                />
              </div>

              {/* Decorative Corner 3D Images */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white/80">Corner Decorative 3D Images</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Moon Icon */}
                  <div className="p-4 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-2">
                    <span className="font-semibold text-white/70">Top-Left Moon Image</span>
                    <input
                      type="text"
                      value={config.about.moonIconUrl}
                      onChange={(e) => {
                        updateAbout({ moonIconUrl: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#141414] border border-white/10 rounded-lg p-2 text-white text-xs"
                    />
                    <label className="inline-block px-3 py-1.5 rounded-lg bg-white/10 text-white text-[11px] cursor-pointer">
                      <span>Upload New Moon</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e, (base64) => updateAbout({ moonIconUrl: base64 }))
                        }
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Lego Icon */}
                  <div className="p-4 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-2">
                    <span className="font-semibold text-white/70">Top-Right Lego Image</span>
                    <input
                      type="text"
                      value={config.about.legoIconUrl}
                      onChange={(e) => {
                        updateAbout({ legoIconUrl: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#141414] border border-white/10 rounded-lg p-2 text-white text-xs"
                    />
                    <label className="inline-block px-3 py-1.5 rounded-lg bg-white/10 text-white text-[11px] cursor-pointer">
                      <span>Upload New Lego</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e, (base64) => updateAbout({ legoIconUrl: base64 }))
                        }
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Bottom-Left 3D Object */}
                  <div className="p-4 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-2">
                    <span className="font-semibold text-white/70">Bottom-Left 3D Shape</span>
                    <input
                      type="text"
                      value={config.about.object3DUrl}
                      onChange={(e) => {
                        updateAbout({ object3DUrl: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#141414] border border-white/10 rounded-lg p-2 text-white text-xs"
                    />
                    <label className="inline-block px-3 py-1.5 rounded-lg bg-white/10 text-white text-[11px] cursor-pointer">
                      <span>Upload New Object</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e, (base64) => updateAbout({ object3DUrl: base64 }))
                        }
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Bottom-Right Group */}
                  <div className="p-4 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-2">
                    <span className="font-semibold text-white/70">Bottom-Right 3D Group</span>
                    <input
                      type="text"
                      value={config.about.group3DUrl}
                      onChange={(e) => {
                        updateAbout({ group3DUrl: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#141414] border border-white/10 rounded-lg p-2 text-white text-xs"
                    />
                    <label className="inline-block px-3 py-1.5 rounded-lg bg-white/10 text-white text-[11px] cursor-pointer">
                      <span>Upload New Group</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e, (base64) => updateAbout({ group3DUrl: base64 }))
                        }
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold uppercase text-white tracking-wider">Services List</h3>
                <button
                  onClick={() => {
                    const num = String(config.services.length + 1).padStart(2, '0');
                    addService({
                      number: num,
                      title: 'New Service',
                      description: 'High quality 3D service description.',
                    });
                    showSaveNotification();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B600A8] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Service</span>
                </button>
              </div>

              <div className="space-y-4">
                {config.services.map((service) => (
                  <div key={service.id} className="bg-[#141414] border border-[#222222] rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={service.number}
                        onChange={(e) => {
                          updateService(service.id, { number: e.target.value });
                          showSaveNotification();
                        }}
                        className="w-16 bg-[#0C0C0C] border border-white/10 rounded-lg p-2 text-white text-xs font-bold text-center"
                      />
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => {
                          updateService(service.id, { title: e.target.value });
                          showSaveNotification();
                        }}
                        className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-lg p-2 text-white text-xs font-semibold"
                      />
                      <button
                        onClick={() => {
                          deleteService(service.id);
                          showSaveNotification();
                        }}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={service.description}
                      onChange={(e) => {
                        updateService(service.id, { description: e.target.value });
                        showSaveNotification();
                      }}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-lg p-2.5 text-white/80 text-xs leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PROJECTS MANAGEMENT */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold uppercase text-white tracking-wider">Project Cards</h3>
                <button
                  onClick={() => {
                    const num = String(config.projects.length + 1).padStart(2, '0');
                    addProject({
                      number: num,
                      name: 'New 3D Project',
                      category: 'Client',
                      description: 'Custom 3D project showcase description.',
                      liveUrl: 'https://example.com',
                      col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
                      col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
                      col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
                    });
                    showSaveNotification();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B600A8] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="space-y-6">
                {config.projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className={`bg-[#141414] border rounded-3xl p-6 space-y-4 transition-all ${
                      project.hidden ? 'border-amber-500/30 opacity-60' : 'border-[#222222]'
                    }`}
                  >
                    {/* Header Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black px-2.5 py-1 rounded bg-[#B600A8]/20 text-[#B600A8]">
                          {project.number}
                        </span>
                        <h4 className="font-bold text-white text-base">{project.name}</h4>
                        {project.hidden && (
                          <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                            Hidden
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {/* Reorder Up */}
                        <button
                          disabled={idx === 0}
                          onClick={() => {
                            reorderProjects(idx, idx - 1);
                            showSaveNotification();
                          }}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-20 cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>

                        {/* Reorder Down */}
                        <button
                          disabled={idx === config.projects.length - 1}
                          onClick={() => {
                            reorderProjects(idx, idx + 1);
                            showSaveNotification();
                          }}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-20 cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>

                        {/* Hide / Show */}
                        <button
                          onClick={() => {
                            toggleHideProject(project.id);
                            showSaveNotification();
                          }}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                          title={project.hidden ? 'Unhide Project' : 'Hide Project'}
                        >
                          {project.hidden ? <EyeOff className="w-4 h-4 text-amber-400" /> : <Eye className="w-4 h-4" />}
                        </button>

                        {/* Duplicate */}
                        <button
                          onClick={() => {
                            duplicateProject(project.id);
                            showSaveNotification();
                          }}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                          title="Duplicate Project"
                        >
                          <Copy className="w-4 h-4" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => {
                            if (confirm(`Delete project "${project.name}"?`)) {
                              deleteProject(project.id);
                              showSaveNotification();
                            }
                          }}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          title="Delete Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-white/60 mb-1">Project Name</label>
                        <input
                          type="text"
                          value={project.name}
                          onChange={(e) => {
                            updateProject(project.id, { name: e.target.value });
                            showSaveNotification();
                          }}
                          className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-white/60 mb-1">Category (Client / Personal)</label>
                        <input
                          type="text"
                          value={project.category}
                          onChange={(e) => {
                            updateProject(project.id, { category: e.target.value });
                            showSaveNotification();
                          }}
                          className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-white/60 mb-1">Live Project Link</label>
                        <input
                          type="text"
                          value={project.liveUrl || ''}
                          onChange={(e) => {
                            updateProject(project.id, { liveUrl: e.target.value });
                            showSaveNotification();
                          }}
                          className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white"
                        />
                      </div>
                    </div>

                    {/* Image URL Inputs & Upload Controls */}
                    <div className="space-y-3 pt-2">
                      <span className="block text-xs uppercase tracking-wider font-semibold text-white/70">
                        Project Image Assets (2 Stacked Left + 1 Main Right)
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {/* Image 1 */}
                        <div className="p-3 bg-[#0C0C0C] border border-white/10 rounded-xl space-y-2">
                          <span className="text-[11px] text-white/60 font-semibold">Left Image 1</span>
                          <input
                            type="text"
                            value={project.col1Image1}
                            onChange={(e) => {
                              updateProject(project.id, { col1Image1: e.target.value });
                              showSaveNotification();
                            }}
                            className="w-full bg-[#141414] border border-white/10 rounded p-1.5 text-white text-[11px]"
                          />
                          <label className="inline-block px-2.5 py-1 rounded bg-white/10 text-white text-[10px] cursor-pointer">
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleFileUpload(e, (base64) =>
                                  updateProject(project.id, { col1Image1: base64 })
                                )
                              }
                              className="hidden"
                            />
                          </label>
                        </div>

                        {/* Image 2 */}
                        <div className="p-3 bg-[#0C0C0C] border border-white/10 rounded-xl space-y-2">
                          <span className="text-[11px] text-white/60 font-semibold">Left Image 2</span>
                          <input
                            type="text"
                            value={project.col1Image2}
                            onChange={(e) => {
                              updateProject(project.id, { col1Image2: e.target.value });
                              showSaveNotification();
                            }}
                            className="w-full bg-[#141414] border border-white/10 rounded p-1.5 text-white text-[11px]"
                          />
                          <label className="inline-block px-2.5 py-1 rounded bg-white/10 text-white text-[10px] cursor-pointer">
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleFileUpload(e, (base64) =>
                                  updateProject(project.id, { col1Image2: base64 })
                                )
                              }
                              className="hidden"
                            />
                          </label>
                        </div>

                        {/* Image 3 (Right) */}
                        <div className="p-3 bg-[#0C0C0C] border border-white/10 rounded-xl space-y-2">
                          <span className="text-[11px] text-white/60 font-semibold">Right Main Image</span>
                          <input
                            type="text"
                            value={project.col2Image}
                            onChange={(e) => {
                              updateProject(project.id, { col2Image: e.target.value });
                              showSaveNotification();
                            }}
                            className="w-full bg-[#141414] border border-white/10 rounded p-1.5 text-white text-[11px]"
                          />
                          <label className="inline-block px-2.5 py-1 rounded bg-white/10 text-white text-[10px] cursor-pointer">
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleFileUpload(e, (base64) =>
                                  updateProject(project.id, { col2Image: base64 })
                                )
                              }
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: MARQUEE GIFS */}
          {activeTab === 'marquee' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold uppercase text-white tracking-wider">
                    Marquee GIFs ({config.marqueeGifs.length})
                  </h3>
                  <p className="text-xs text-white/50">Row 1 displays first 11 GIFs, Row 2 displays remaining</p>
                </div>

                <label className="px-4 py-2 rounded-xl bg-[#B600A8] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload New GIF</span>
                  <input
                    type="file"
                    accept="image/gif,image/*"
                    onChange={(e) =>
                      handleFileUpload(e, (base64) => addMarqueeGif(base64))
                    }
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {config.marqueeGifs.map((gifUrl, idx) => (
                  <div key={idx} className="bg-[#141414] border border-[#222222] rounded-2xl p-3 space-y-2">
                    <div className="h-32 rounded-xl overflow-hidden bg-[#0C0C0C] border border-white/10 relative group">
                      <img src={gifUrl} alt={`Marquee GIF ${idx + 1}`} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 text-[10px] font-bold bg-black/70 px-2 py-0.5 rounded text-white">
                        #{idx + 1}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={gifUrl}
                        onChange={(e) => {
                          updateMarqueeGif(idx, e.target.value);
                          showSaveNotification();
                        }}
                        className="flex-1 bg-[#0C0C0C] border border-white/10 rounded p-1.5 text-white text-[10px]"
                      />
                      <button
                        onClick={() => {
                          removeMarqueeGif(idx);
                          showSaveNotification();
                        }}
                        className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CONTACT & SEO */}
          {activeTab === 'contact' && (
            <div className="space-y-6 bg-[#141414] border border-[#222222] rounded-3xl p-6">
              <h3 className="text-base font-bold uppercase text-white tracking-wider">Contact & SEO Settings</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Contact Email</label>
                  <input
                    type="email"
                    value={config.contactDetails.email}
                    onChange={(e) => {
                      updateConfig({
                        contactDetails: { ...config.contactDetails, email: e.target.value },
                      });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-white/70 mb-1 font-medium">Availability Status</label>
                  <input
                    type="text"
                    value={config.contactDetails.availability}
                    onChange={(e) => {
                      updateConfig({
                        contactDetails: { ...config.contactDetails, availability: e.target.value },
                      });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              {/* SEO Meta */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white/80">SEO Metadata</h4>

                <div>
                  <label className="block text-xs text-white/60 mb-1">Meta Title</label>
                  <input
                    type="text"
                    value={config.seo.metaTitle}
                    onChange={(e) => {
                      updateConfig({
                        seo: { ...config.seo, metaTitle: e.target.value },
                      });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60 mb-1">Meta Description</label>
                  <textarea
                    rows={3}
                    value={config.seo.metaDescription}
                    onChange={(e) => {
                      updateConfig({
                        seo: { ...config.seo, metaDescription: e.target.value },
                      });
                      showSaveNotification();
                    }}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl p-2.5 text-white text-xs leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: SOURCE CODE EXPORT & VERCEL */}
          {activeTab === 'export' && (
            <div className="space-y-6 bg-[#141414] border border-amber-500/20 rounded-3xl p-8 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
                    Production Export
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white mt-2">Source Code & Vercel Deploy</h3>
                  <p className="text-xs text-white/60 max-w-lg mt-1 leading-relaxed">
                    Download complete project source code as a standalone, Vercel-ready ZIP package.
                    Includes package.json, src/, index.html, vercel.json, and all live admin customizations!
                  </p>
                </div>

                <button
                  onClick={exportProjectZip}
                  disabled={isExporting}
                  className="px-8 py-4 rounded-2xl bg-[#B600A8] hover:bg-[#B600A8]/80 text-white font-bold uppercase tracking-widest text-sm transition-all shadow-xl flex items-center gap-3 shrink-0 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-5 h-5" />
                  <span>{isExporting ? 'Generating ZIP...' : 'Download Project ZIP'}</span>
                </button>
              </div>

              {/* Steps for Vercel Deployment */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
                <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-1">
                  <span className="font-bold text-[#B600A8]">Step 1: Download ZIP</span>
                  <p className="text-white/60">Extract the downloaded ZIP file on your computer.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-1">
                  <span className="font-bold text-[#B600A8]">Step 2: Push to GitHub</span>
                  <p className="text-white/60">Create a repository on GitHub and commit all extracted files.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-1">
                  <span className="font-bold text-[#B600A8]">Step 3: Deploy to Vercel</span>
                  <p className="text-white/60">Import GitHub repo to Vercel and click Deploy! Zero lock-in.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB: PRICING MANAGEMENT */}
          {activeTab === 'pricing' && <PricingManagementSection />}

          {/* TAB: ENQUIRIES MANAGEMENT */}
          {activeTab === 'enquiries' && <EnquiriesManagementSection />}

          {/* TAB: SOCIAL LINKS */}
          {activeTab === 'social' && <SocialLinksSection />}

          {/* TAB: HERO CONTROLS */}
          {activeTab === 'hero' && (
            <div className="space-y-8">
              <HeroControlsSection onSave={showSaveNotification} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
