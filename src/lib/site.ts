export const navigation = [
  { label: 'Work', path: '/projects/', section: 'work' },
  { label: 'Publications', path: '/publications/', section: 'publications' },
  { label: 'Experience', path: '/experience/', section: 'experience' },
  { label: 'Blog', path: '/blog/', section: 'blog' },
];

export function sitePath(path = '/') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}

export function dateLabel(date: string, includeDay = true) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: includeDay ? 'numeric' : undefined,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export function newestFirst<T extends { data: { date: string } }>(entries: T[]) {
  return entries.sort((first, second) => second.data.date.localeCompare(first.data.date));
}
