export type NavSection = 'work' | 'garden' | 'contact'

export const PRIMARY_NAV_ITEMS = [
  { to: '/work', key: 'work' as const, label: 'work', icon: 'briefcase-outline' },
  { to: '/garden', key: 'garden' as const, label: 'garden', icon: 'edelweiss' },
  { to: '/contact', key: 'contact' as const, label: 'contact', icon: 'phone' },
] as const
