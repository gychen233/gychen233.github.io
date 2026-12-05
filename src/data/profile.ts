export const profile = {
  name: 'Guoyi Chen',
  biography: 'I am an undergraduate student at Peking University. I study embodied AI under the guidance of Professor Hao Dong.',
  research: '',
  portrait: '',
  email: 'chenguoyi233@gmail.com',
  scholar: '',
  cv: '',
  github: 'https://github.com/gychen233',
};

export const publications = [
  {
    title: 'An example publication title',
    authors: 'Author Name, Coauthor Name',
    venue: 'Example journal or conference',
    year: 2025,
    url: '',
    featured: true,
    sample: true,
  },
].sort((first, second) => second.year - first.year);

// Keep the newest experience first. Periods are free text so they can include “Present”.
export const experience = [
  {
    role: 'Undergraduate Student',
    organization: 'Peking University',
    period: '2025–Present',
    description: '',
    sample: false,
  },
  {
    role: 'Example role',
    organization: 'Organization name',
    period: '2024–Present',
    description: 'Use this space for one or two outcomes that show the scope of your work.',
    sample: true,
  },
  {
    role: 'Example degree or research role',
    organization: 'Institution name',
    period: '2020–2024',
    description: 'Mention a relevant research topic, collaboration, or piece of work.',
    sample: true,
  },
];

interface Award {
  title: string;
  year?: number;
  issuer?: string;
  url?: string;
}

// List awards from newest to oldest.
export const awards: Award[] = [
  {
    title: 'Gold Medal, ICPC Asia Chengdu Regional Contest',
    year: 2026,
    url: 'https://icpc.global/regionals/finder/Chengdu-2027/standings',
  },
  {
    title: 'Gold Medal, ICPC Asia Xi’an Regional Contest',
    year: 2025,
    url: 'https://icpc.pku.edu.cn/docs/2026-09/e276859a1bcc434b953e2e2d8ae12231.pdf',
  },
];
