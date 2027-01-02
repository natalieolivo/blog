// The Hugo site stored the choice under "theme", so existing visitors keep it.
export const COLOR_SCHEME_KEY = 'theme';

export const site = {
  title: 'Natalie Olivo - AI Technologist, Teacher, Composer',
  brand: 'Natalie Olivo',
  description: 'Teaching philosophy, curriculum, code projects',
  url: 'https://natalieolivo.tech',
  nav: [
    { name: 'About', href: '/about/' },
    { name: 'Apps', href: '/apps/' },
    { name: 'My Strategy', href: '/my-strategy/' },
    { name: 'Writing', href: '/writing/' },
    { name: 'Resume', href: '/resume/' },
    { name: 'Contact', href: '/contact/' },
  ],
  footer: {
    contact: [
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/natalieolivo/' },
      { name: 'GitHub', href: 'https://github.com/natalieolivo' },
    ],
  },
} as const;
