import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultSiteConfig } from '../data/defaultData';
import { SiteConfig, Project, ServiceItem, HeroSectionData, AboutSectionData, PricingPackage, SocialLink } from '../types';

interface SiteContextType {
  config: SiteConfig;
  updateConfig: (updater: Partial<SiteConfig> | ((prev: SiteConfig) => SiteConfig)) => void;
  resetConfig: () => void;
  updateHero: (heroData: Partial<HeroSectionData>) => void;
  updateAbout: (aboutData: Partial<AboutSectionData>) => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  toggleHideProject: (id: string) => void;
  reorderProjects: (startIndex: number, endIndex: number) => void;
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, service: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;
  addMarqueeGif: (gifUrl: string) => void;
  removeMarqueeGif: (index: number) => void;
  updateMarqueeGif: (index: number, newUrl: string) => void;
  addPricingPackage: (pkg: Omit<PricingPackage, 'id'>) => void;
  updatePricingPackage: (id: string, pkg: Partial<PricingPackage>) => void;
  deletePricingPackage: (id: string) => void;
  addSocialLink: (link: Omit<SocialLink, 'id'>) => void;
  updateSocialLink: (id: string, link: Partial<SocialLink>) => void;
  deleteSocialLink: (id: string) => void;
  contactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'jack_portfolio_site_config_v1';

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultSiteConfig, ...parsed };
      }
    } catch (e) {
      console.error('Failed to load saved config from localStorage:', e);
    }
    return defaultSiteConfig;
  });

  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.error('Failed to save config to localStorage:', e);
    }
  }, [config]);

  const updateConfig = (updater: Partial<SiteConfig> | ((prev: SiteConfig) => SiteConfig)) => {
    setConfigState((prev) => {
      if (typeof updater === 'function') {
        return updater(prev);
      }
      return { ...prev, ...updater };
    });
  };

  const resetConfig = () => {
    setConfigState(defaultSiteConfig);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateHero = (heroData: Partial<HeroSectionData>) => {
    setConfigState((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...heroData },
    }));
  };

  const updateAbout = (aboutData: Partial<AboutSectionData>) => {
    setConfigState((prev) => ({
      ...prev,
      about: { ...prev.about, ...aboutData },
    }));
  };

  const addProject = (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...projectData,
      id: `p_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    setConfigState((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  };

  const updateProject = (id: string, projectData: Partial<Project>) => {
    setConfigState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...projectData } : p)),
    }));
  };

  const deleteProject = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const duplicateProject = (id: string) => {
    setConfigState((prev) => {
      const proj = prev.projects.find((p) => p.id === id);
      if (!proj) return prev;
      const copy: Project = {
        ...proj,
        id: `p_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        name: `${proj.name} (Copy)`,
        number: `${String(prev.projects.length + 1).padStart(2, '0')}`,
      };
      return {
        ...prev,
        projects: [...prev.projects, copy],
      };
    });
  };

  const toggleHideProject = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, hidden: !p.hidden } : p)),
    }));
  };

  const reorderProjects = (startIndex: number, endIndex: number) => {
    setConfigState((prev) => {
      const result: Project[] = Array.from(prev.projects);
      const [removed] = result.splice(startIndex, 1);
      if (removed) {
        result.splice(endIndex, 0, removed);
      }
      // Re-number projects cleanly
      const renumbered: Project[] = result.map((item, idx) => ({
        ...item,
        number: String(idx + 1).padStart(2, '0'),
      }));
      return { ...prev, projects: renumbered };
    });
  };

  const addService = (serviceData: Omit<ServiceItem, 'id'>) => {
    const newService: ServiceItem = {
      ...serviceData,
      id: `s_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    setConfigState((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));
  };

  const updateService = (id: string, serviceData: Partial<ServiceItem>) => {
    setConfigState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...serviceData } : s)),
    }));
  };

  const deleteService = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const addMarqueeGif = (gifUrl: string) => {
    setConfigState((prev) => ({
      ...prev,
      marqueeGifs: [...prev.marqueeGifs, gifUrl],
    }));
  };

  const removeMarqueeGif = (index: number) => {
    setConfigState((prev) => ({
      ...prev,
      marqueeGifs: prev.marqueeGifs.filter((_, i) => i !== index),
    }));
  };

  const updateMarqueeGif = (index: number, newUrl: string) => {
    setConfigState((prev) => ({
      ...prev,
      marqueeGifs: prev.marqueeGifs.map((url, i) => (i === index ? newUrl : url)),
    }));
  };

  const addPricingPackage = (pkgData: Omit<PricingPackage, 'id'>) => {
    const newPkg: PricingPackage = {
      ...pkgData,
      id: `price_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    setConfigState((prev) => ({
      ...prev,
      pricing: [...(prev.pricing || []), newPkg],
    }));
  };

  const updatePricingPackage = (id: string, pkgData: Partial<PricingPackage>) => {
    setConfigState((prev) => ({
      ...prev,
      pricing: (prev.pricing || []).map((p) => (p.id === id ? { ...p, ...pkgData } : p)),
    }));
  };

  const deletePricingPackage = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      pricing: (prev.pricing || []).filter((p) => p.id !== id),
    }));
  };

  const addSocialLink = (linkData: Omit<SocialLink, 'id'>) => {
    const newLink: SocialLink = {
      ...linkData,
      id: `social_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    setConfigState((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, newLink],
    }));
  };

  const updateSocialLink = (id: string, linkData: Partial<SocialLink>) => {
    setConfigState((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((s) => (s.id === id ? { ...s, ...linkData } : s)),
    }));
  };

  const deleteSocialLink = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((s) => s.id !== id),
    }));
  };


  return (
    <SiteContext.Provider
      value={{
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
        contactModalOpen,
        setContactModalOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};
