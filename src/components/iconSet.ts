import {
  BookOpen, CalendarDays, ChevronDown, ClipboardList, ExternalLink,
  GraduationCap, Hash, Heart, HeartHandshake, House, Laptop, Lightbulb, Menu,
  School, Sparkles, Wallet, Users, UserRound, X,
  type LucideIcon,
} from 'lucide-react';

export const iconSet = {
  book: BookOpen, calendar: CalendarDays, chevron: ChevronDown,
  clipboard: ClipboardList, external: ExternalLink, graduation: GraduationCap,
  hash: Hash, heart: Heart, heartHandshake: HeartHandshake, house: House,
  laptop: Laptop, lightbulb: Lightbulb, menu: Menu, school: School,
  sparkles: Sparkles, wallet: Wallet, users: Users, user: UserRound, close: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconSet;
