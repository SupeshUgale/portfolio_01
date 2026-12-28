/**
 * Configurable personal identity, contact channels, and copy for Supesh Ugale.
 * Update values here to customize personal info, resume URL, or contact backend.
 */
export const PROFILE = {
  name: 'Supesh Ugale',
  shortName: 'Supesh',
  initials: 'SU',
  role: 'Full Stack MERN Stack Developer',
  education: 'Diploma in Information Technology — 3rd Year',
  location: 'Maharashtra, India',
  githubUsername: 'SupeshUgale',
  githubUrl: 'https://github.com/SupeshUgale',
  // Exact email provided in profile specification; update here if needed.
  email: 'supeshugale@31gmail.com',
  phone: '7620309157',

  hero: {
    badge: 'Full Stack MERN Developer • IT Diploma (3rd Year)',
    greeting: "Hi, I'm Supesh Ugale",
    roleTitle: 'Full Stack MERN Developer',
    headline: 'Building Modern Web Experiences with Code & Creativity.',
    tagline: 'Turning Ideas Into Interactive Digital Experiences.',
    primaryCta: 'Explore My Work',
    resumeCta: 'Download Resume',
    secondaryCta: 'Contact Me',
  },

  about: {
    bio: "I'm Supesh Ugale, a passionate Information Technology diploma student and aspiring Full Stack MERN Developer. I enjoy building modern, responsive, and interactive web applications. I love exploring new technologies, solving real-world problems, and transforming ideas into functional digital products.",
    focusAreas: [
      {
        title: 'Full Stack MERN Engineering',
        detail: 'Designing React interfaces connected to Node.js, Express.js, REST APIs, and MongoDB/MySQL data layers.',
      },
      {
        title: 'Cross-Platform Craft',
        detail: 'Expanding beyond the browser into Android mobile interfaces and offline-first Electron desktop apps.',
      },
      {
        title: 'Interactive UI & 3D Web',
        detail: 'Blending responsive glassmorphic layouts with Three.js spatial visuals and smooth motion choreography.',
      },
    ],
  },

  resume: {
    // Set to a hosted PDF path (e.g. '/Supesh_Ugale_Resume.pdf') when available.
    // While empty, clicking Download Resume opens an interactive Printable Resume Sheet.
    downloadUrl: '',
    fileName: 'Supesh_Ugale_Resume.pdf',
  },

  contact: {
    // Optional JSON POST endpoint (e.g. Formspree / Web3Forms / custom Express API).
    // Leave empty until connected so the UI never fakes a backend delivery.
    endpoint: '',
    availabilityNote: 'Available for IT internships, freelance web projects, and MERN stack collaboration.',
  },

  socials: {
    github: 'https://github.com/SupeshUgale',
    // Leave optional external profiles empty until verified URLs are provided.
    linkedin: '',
    twitter: '',
  },
};
