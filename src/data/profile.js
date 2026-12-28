// Single source of truth for identity, contact details and verifiable claims.
// Everything here must be factual — if something cannot be evidenced, it does
// not belong in this file.

export const profile = {
  name: 'Yuvaraj Dudukuru',
  shortName: 'Yuvaraj',
  monogram: 'YD',
  title: 'AI & Data Science Engineer',
  positioning: 'I build software, explore emerging technology, and teach what I learn.',
  location: 'Hyderabad, India',
  timezone: 'IST (UTC+5:30)',

  // No email address lives in this file. A published address belongs in
  // src/config/legal.js and reaches the page only through <EmailLink>, which
  // assembles it after mount so it never ships inside the prerendered HTML.
  // The WhatsApp number is not here either: it is a personal mobile, so it lives
  // split into parts in src/config/legal.js and is assembled after mount by
  // <WhatsAppLink>, never in a prerendered document.
  resumeUrl: '/resume.pdf',

  socials: {
    github: 'https://github.com/yuvaraj-dudukuru',
    githubHandle: 'yuvaraj-dudukuru',
    linkedin: 'https://www.linkedin.com/in/yuvaraj-dudukuru',
    linkedinHandle: 'yuvaraj-dudukuru',
  },

  // Short, checkable answer to "what does he actually do".
  summary: [
    'I work across AI and data science engineering, full-stack product development, and technical education. Most of what I build starts as a problem I have run into myself, and ends as something other people can use.',
    'Alongside building, I teach. I run structured, project-based programmes in Python, AI/ML and web development, and teach Java full stack with Spring Boot, C, C++ and JavaScript, because explaining a system is the fastest way to find out whether you actually understand it.',
  ],

  roles: [
    { role: 'Co-Founder', org: 'Lumora Space', period: 'Current', current: true },
    { role: 'Founder', org: 'Progressis 2', period: 'Current', current: true },
    { role: 'COO', org: 'Fraylon Technologies', period: 'Past', current: false },
    // From the resume, which gives lengths rather than dates.
    { role: 'Technical Trainer', org: 'BKIT', period: '1 year' },
    { role: 'AI Trainer', org: 'GenAI SkillGen', period: '1 year' },
    { role: 'UI Designer', org: 'Sivi Quantum Labs', period: '1 month' },
  ],

  // Same list as the resume. Each href is the issuer's own verification page.
  credentials: [
    {
      label: 'Agentic AI Certified Foundations Associate',
      issuer: 'Oracle',
      year: '2026',
      href: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=FFC1D4BE58918D441D80BC89EF243EC7C3E53EDD16F45BE78742A0B03B7D51D9',
    },
    {
      label: "CS50's Introduction to Artificial Intelligence with Python",
      issuer: 'Harvard University',
      year: '2026',
      href: 'https://certificates.cs50.io/aeaf1555-9634-4f3c-9598-804c5449d205.pdf?size=letter',
    },
    {
      label: "CS50's Introduction to Programming with Python",
      issuer: 'Harvard University',
      year: '2025',
      href: 'https://certificates.cs50.io/999e6c89-533c-4b23-8819-6f5ba79c6b1b.pdf?size=letter',
    },
    {
      label: 'Software Engineer Intern Role Certification',
      issuer: 'HackerRank',
      year: '2026',
      href: 'https://www.hackerrank.com/certificates/iframe/058e9be4820c',
    },
    {
      label: 'Claude 101',
      issuer: 'Anthropic Claude Academy',
      year: '2026',
      href: 'https://academy.claude.com/verify/37fe2c87b31a43772940ca0b4207980b',
    },
  ],

  // Figures the owner can stand behind. Deliberately approximate, never precise
  // numbers that imply tracking that does not exist.
  signals: [
    { value: '200+', label: 'Students taught', note: 'Across colleges and skilling batches' },
    { value: '5+', label: 'Systems shipped', note: 'Deployed and in use or demoable' },
    { value: '3', label: 'Disciplines', note: 'AI/DS, product engineering, teaching' },
  ],
};

export default profile;
