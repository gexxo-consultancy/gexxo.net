export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Gexxo Digital",
  description: "High-performance digital agency based in Spain.",
  // ADD THESE TWO LINES HERE
  email: "info@gexxo.net",
  phone: "+34 961 336 135",
  navItems: [
    { label: "projects", href: "/projects" },
    { label: "services", href: "/services" },
    { label: "about", href: "/about" },
    { label: "contact", href: "/contact" }
  ],
  links: {
    contact: "/contact",
    projects: "/projects",
    linkedin: "https://linkedin.com", 
    facebook: "https://facebook.com", 
  }
};