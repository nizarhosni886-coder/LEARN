import {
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
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, match: '/dashboard' },
  { label: 'Learn', path: '/learn', icon: BookOpen, match: '/learn' },
  { label: 'Practice', path: '/practice', icon: Pencil, match: '/practice' },
  { label: 'BAC Exams', path: '/exams', icon: FileText, match: '/exams' },
  { label: 'Review', path: '/review', icon: RefreshCw, match: '/review' },
  { label: 'Progress', path: '/progress', icon: BarChart3, match: '/progress' },
  { label: 'Mistakes', path: '/mistakes', icon: AlertCircle, match: '/mistakes' },
  { label: 'Study Planner', path: '/planner', icon: CalendarDays, match: '/planner' },
  { label: 'AI Tutor', path: '/tutor', icon: MessageSquareText, match: '/tutor' },
];

const adminNav: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: Settings, match: '/settings' },
  { label: 'Admin', path: '/admin', icon: Shield, match: '/admin' },
];

export function getNavItems(role: Role | undefined): NavItem[] {
  if (role === 'admin') return [...baseNav, ...adminNav];
  return [...baseNav, { label: 'Settings', path: '/settings', icon: Settings, match: '/settings' }];
}
