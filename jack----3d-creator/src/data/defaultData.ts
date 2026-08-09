import { SiteConfig } from '../types';

export const defaultSiteConfig: SiteConfig = {
  siteName: "Jack -- 3D Creator",
  logoText: "JACK 3D",
  primaryColor: "#B600A8",
  backgroundColor: "#0C0C0C",
  seo: {
    metaTitle: "Jack -- 3D Creator Portfolio",
    metaDescription: "3D Creator driven by crafting striking and unforgettable projects. Branding, web design, and high-quality photorealistic 3D renders.",
    keywords: "3D Creator, Motion Design, Rendering, Branding, Web Design, Portfolio, Jack",
    faviconUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
  },
  contactDetails: {
    email: "jack@3dcreator.studio",
    location: "Global / Remote",
    availability: "Available for Q3/Q4 Projects",
  },
  socialLinks: [
    { id: "1", name: "Twitter", url: "https://twitter.com" },
    { id: "2", name: "Instagram", url: "https://instagram.com" },
    { id: "3", name: "Behance", url: "https://behance.net" },
    { id: "4", name: "LinkedIn", url: "https://linkedin.com" },
  ],
  hero: {
    navLinks: [
      { label: "About", href: "#about" },
      { label: "Price", href: "/pricing" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "/contact" },
    ],
    heading: "Hi, i'm jack",
    subtext: "a 3d creator driven by crafting striking and unforgettable projects",
    portraitUrl: "https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png",
    contactButtonText: "Contact Me",
    headingFontSizeDesktop: 280,
    headingFontSizeMobile: 120,
    lineHeight: 1,
    letterSpacing: -0.02,
    textAlign: 'center' as const,
  },
  marqueeGifs: [
    "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
    "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
    "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
    "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
    "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
    "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
    "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
    "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
    "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
    "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
    "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
    "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
    "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
    "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
    "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
    "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
    "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
    "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
    "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
    "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
    "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
  ],
  about: {
    heading: "About me",
    paragraph: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!",
    moonIconUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    object3DUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    legoIconUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    group3DUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
  },
  services: [
    {
      id: "s1",
      number: "01",
      title: "3D Modeling",
      description: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.",
    },
    {
      id: "s2",
      number: "02",
      title: "Rendering",
      description: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.",
    },
    {
      id: "s3",
      number: "03",
      title: "Motion Design",
      description: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.",
    },
    {
      id: "s4",
      number: "04",
      title: "Branding",
      description: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.",
    },
    {
      id: "s5",
      number: "05",
      title: "Web Design",
      description: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.",
    },
  ],
  projects: [
    {
      id: "p1",
      number: "01",
      name: "Nextlevel Studio",
      category: "Client",
      description: "3D visual identity and motion branding for an elite creative studio.",
      liveUrl: "https://example.com/nextlevel",
      col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
    {
      id: "p2",
      number: "02",
      name: "Aura Brand Identity",
      category: "Personal",
      description: "Abstract 3D spatial exploration and lighting studies for personal research.",
      liveUrl: "https://example.com/aura",
      col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
    {
      id: "p3",
      number: "03",
      name: "Solaris Digital",
      category: "Client",
      description: "Interactive web 3D assets and animated graphics for Solaris digital platform.",
      liveUrl: "https://example.com/solaris",
      col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  ],
  pricing: [
    {
      id: "price-1",
      name: "Starter Landing Page",
      startingPrice: 299,
      description: "Perfect for new projects",
      features: [
        "1 responsive landing page",
        "Contact form",
        "Basic SEO",
        "1 revision",
        "Mobile optimized"
      ],
      isPopular: false
    },
    {
      id: "price-2",
      name: "Business Website",
      startingPrice: 699,
      description: "For established businesses",
      features: [
        "4–6 responsive pages",
        "Professional design",
        "Enquiry form",
        "Basic SEO setup",
        "Analytics integration",
        "2 revisions"
      ],
      isPopular: true
    },
    {
      id: "price-3",
      name: "Booking / Service Website",
      startingPrice: 999,
      description: "With appointment system",
      features: [
        "Booking/enquiry flow",
        "Service showcase pages",
        "Notifications (WhatsApp/Email)",
        "CMS/admin controls",
        "SEO optimized",
        "Deployment included"
      ],
      isPopular: false
    },
    {
      id: "price-4",
      name: "Custom Website / Web App",
      startingPrice: 0,
      description: "Bespoke solutions",
      features: [
        "Custom scope & timeline",
        "Advanced integrations",
        "Dashboard & admin panel",
        "Complex interactions",
        "Full support",
        "Request a custom quote"
      ],
      isPopular: false,
      ctaText: "Request a Quote",
      ctaLink: "/contact"
    }
  ],
};

