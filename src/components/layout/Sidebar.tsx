'use client';

import {
  Home,
  TrendingUp,
  Bookmark,
  GraduationCap,
  ChevronDown,
  Brain,
  Bot,
  Database,
  Settings,
  MessageSquare,
  Eye,
  Type,
  Workflow,
  Gamepad2,
  Shield,
  FileText,
  Newspaper,
  Circle,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockTopics } from '@/data/mock-topics';
import { useState } from 'react';

const mainNavItems = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'trending', label: 'Trending', icon: TrendingUp, href: '/trending' },
  { id: 'collections', label: 'Collections', icon: Bookmark, href: '/collections' },
  { id: 'learning', label: 'My Learning', icon: GraduationCap, href: '/learning' },
];

// Map icon names from mock data to actual Lucide components
const iconMap: Record<string, LucideIcon> = {
  Brain,
  Bot,
  Database,
  Settings,
  MessageSquare,
  Eye,
  Type,
  Workflow,
  Gamepad2,
  Shield,
  FileText,
  Newspaper,
  Circle,
};

export function Sidebar() {
  const [activeNav, setActiveNav] = useState('home');
  const [topicsExpanded, setTopicsExpanded] = useState(true);

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[var(--color-bg-primary)] border-r border-[var(--color-border-subtle)] overflow-y-auto">
      <nav className="p-4">
        {/* Main Navigation */}
        <ul className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-l-2 border-[var(--color-primary)] -ml-[2px] pl-[calc(0.75rem+2px)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Topics Section */}
        <div className="mt-8">
          <button
            onClick={() => setTopicsExpanded(!topicsExpanded)}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)]"
          >
            Topics
            <ChevronDown className={cn('w-4 h-4 transition-transform', topicsExpanded && 'rotate-180')} />
          </button>

          {topicsExpanded && (
            <ul className="mt-2 space-y-1">
              {mockTopics.slice(0, 8).map((topic) => {
                const IconComponent = iconMap[topic.icon] || Circle;
                return (
                  <li key={topic.id}>
                    <button
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2 rounded-[var(--radius-md)] text-sm transition-colors',
                        topic.isFollowing
                          ? 'text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                      )}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="flex-1 text-left truncate">{topic.name}</span>
                      <span className="text-xs text-[var(--color-text-muted)]">{topic.contentCount}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </nav>
    </aside>
  );
}
