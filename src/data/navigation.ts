export interface NavItem {
  id: string;
  labelKey: 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact';
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'about', labelKey: 'about' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'education', labelKey: 'education' },
  { id: 'contact', labelKey: 'contact' },
];

export function getSectionNumber(id: string): string {
  const index = NAVIGATION_ITEMS.findIndex((item) => item.id === id);
  if (index === -1) return '01';
  const num = index + 1;
  return num < 10 ? `0${num}` : `${num}`;
}
