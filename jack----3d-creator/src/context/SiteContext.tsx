import React, { createContext, useContext, useState, useEffect } from 'react';
import JSZip from 'jszip';
import { defaultSiteConfig } from '../data/defaultData';
import { SiteConfig, Project, ServiceItem, HeroSectionData, AboutSectionData } from '../types';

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
  exportProjectZip: () => Promise<void>;
  isExporting: boolean;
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

  const [isExporting, setIsExporting] = useState(false);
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

  const exportProjectZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();

      // package.json for Vercel deploy
      const pkgJson = {
        name: "jack-3d-portfolio",
        private: true,
        version: "1.0.0",
        type: "module",
        scripts: {
          dev: "vite",
          build: "vite build",
          preview: "vite preview"
        },
        dependencies: {
          "react": "^19.0.0",
          "react-dom": "^19.0.0",
          "motion": "^12.0.0",
          "lucide-react": "^0.500.0"
        },
        devDependencies: {
          "@vitejs/plugin-react": "^5.0.0",
          "@tailwindcss/vite": "^4.0.0",
          "tailwindcss": "^4.0.0",
          "typescript": "^5.0.0",
          "vite": "^6.0.0"
        }
      };

      zip.file("package.json", JSON.stringify(pkgJson, null, 2));

      // vite.config.ts
      const viteConfig = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`;
      zip.file("vite.config.ts", viteConfig);

      // tsconfig.json
      const tsConfig = `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "jsx": "react-jsx",
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "include": ["src"]
}`;
      zip.file("tsconfig.json", tsConfig);

      // index.html
      const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${config.seo.metaTitle || 'Jack -- 3D Creator'}</title>
    <meta name="description" content="${config.seo.metaDescription || ''}" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
  </head>
  <body class="bg-[#0C0C0C] text-[#D7E2EA] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
      zip.file("index.html", indexHtml);

      // vercel.json
      const vercelJson = `{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}`;
      zip.file("vercel.json", vercelJson);

      // src/siteData.json with current live admin customizations!
      zip.file("src/data/liveConfig.json", JSON.stringify(config, null, 2));

      // Create README.md
      const readme = `# Jack -- 3D Creator Portfolio

Vercel-Ready Portfolio Website generated and exported.

## How to Deploy to Vercel

1. Push this folder to GitHub or upload directly to [Vercel](https://vercel.com).
2. Deploy as a standard Vite + React project.
3. Your site is live!

Build Command: \`npm run build\`
Output Directory: \`dist\`
`;
      zip.file("README.md", readme);

      // Generate blob & download
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jack-3d-portfolio-vercel-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export ZIP:', err);
      alert('Failed to generate ZIP export. Please check browser console.');
    } finally {
      setIsExporting(false);
    }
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
        exportProjectZip,
        isExporting,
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
