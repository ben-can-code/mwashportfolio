// App constants

export const SITE_CONFIG = {
  name: "BERNARD KUNG'U",
  description:
    "BACHELOR OF SCIENCE COMPUTER SCIENCE AT MOUNT KENYA UNIVERSITY| Full-stack Developer | Community Builder | AI & Web Enthusiast",
  url: "https://ben-can-code.vercel.app", 
  ogImage: "/images/ujjwal/og-image.png",
  links: {
    email: "bernardmwangi324@gmail.com",
    github: "https://github.com/ben-can-code",
    linkedin: "https://www.linkedin.com/in/bernard-mwangi-75a059235/",
    phone: "+254740423586"
  }
};

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/#achievements" }
];

export const ANIMATION_VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  },
  fadeDown: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  }
};
