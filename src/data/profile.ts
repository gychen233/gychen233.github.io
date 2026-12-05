export const profile = {
  name: 'Guoyi Chen',
  biography: 'I am a [position] in [department or lab] at [institution]. I previously [brief academic background].',
  research: 'I work on [research area]. My current research focuses on [specific question or problem].',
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
