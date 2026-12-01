/**
 * Site configuration
 * Centralized settings for social handles, personal info, and site metadata
 */

// Social handles configuration
export const socialHandles = {
  linkedin: {
    url: "https://www.linkedin.com/in/dtemitope/",
    handle: "dtemitope",
  },
  twitter: {
    url: "https://x.com/devtemitope",
    handle: "devtemitope",
  },
  github: {
    url: "https://github.com/devdre1909",
    handle: "devdre1909",
  },
} as const;

// Each section is its own route (/blog, /faith) listing one post category
export const blogSections = {
  blog: {
    category: "engineering",
    title: "Blog",
    description:
      "Deep dives into software architecture, frontend performance patterns, and lessons from building products at scale.",
  },
  faith: {
    category: "faith",
    title: "Faith & Reflection",
    description: "Notes and reflections on scripture, faith, and the Christian walk.",
  },
} as const;

export const siteConfig = {
  name: "Temitope Adegoke",
  title: "Senior Frontend & React Native Engineer",
  description: "Senior Frontend & React Native Engineer with 6+ years building web and mobile products. Specialized in React Native (Expo), Next.js, and event-driven architectures. Open to remote roles (UTC+1).",
  location: {
    city: "Ibadan",
    country: "Nigeria",
    timezone: "UTC+1",
  },
  email: "adegoketemitope1909@gmail.com",
  canonicalUrl: "https://www.temitope.dev",
  // Scope-call booking page (Cal.com / Calendly). Empty = CTAs fall back to email.
  bookingUrl: "https://cal.com/devtemitope/15min",
  resumeUrl:"https://docs.google.com/document/d/1rSGPnZR-iseUdskzukjpou3AWpCsJxOFSfL4PLVLYa8/export?format=pdf",
} as const;
