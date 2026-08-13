import {
  Terminal,
  LayoutDashboard,
  BookOpen,
  Pencil,
  FileText,
  RefreshCw,
  BarChart3,
  AlertCircle,
  CalendarDays,
  MessageSquareText,
  Settings,
  Shield,
} from 'lucide-react';
import type { Role } from '@/types';

export interface NavItem {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  match: string;
}

const baseNav: NavItem[] = [
  { label: 'nav.dashboard', path: '/dashboard', icon: LayoutDashboard, match: '/dashboard' },
  { label: 'nav.learn', path: '/learn', icon: BookOpen, match: '/learn' },
  { label: 'nav.practice', path: '/practice', icon: Pencil, match: '/practice' },
  { label: 'nav.lab', path: '/lab', icon: Terminal, match: '/lab' },
  { label: 'nav.exams', path: '/exams', icon: FileText, match: '/exams' },
  { label: 'nav.review', path: '/review', icon: RefreshCw, match: '/review' },
  { label: 'nav.progress', path: '/progress', icon: BarChart3, match: '/progress' },
  { label: 'nav.mistakes', path: '/mistakes', icon: AlertCircle, match: '/mistakes' },
  { label: 'nav.planner', path: '/planner', icon: CalendarDays, match: '/planner' },
  { label: 'nav.tutor', path: '/tutor', icon: MessageSquareText, match: '/tutor' },
];

const adminNav: NavItem[] = [
  { label: 'nav.settings', path: '/settings', icon: Settings, match: '/settings' },
  { label: 'nav.admin', path: '/admin', icon: Shield, match: '/admin' },
];

export function getNavItems(role: Role | undefined): NavItem[] {
  if (role === 'admin') return [...baseNav, ...adminNav];
  return [...baseNav, { label: 'nav.settings', path: '/settings', icon: Settings, match: '/settings' }];
}
