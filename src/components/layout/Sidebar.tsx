'use client';

import {
  Home,
  TrendingUp,
  Bookmark,
  GraduationCap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const mainNavItems = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'trending', label: 'Trending', icon: TrendingUp, href: '/trending' },
  { id: 'collections', label: 'Collections', icon: Bookmark, href: '/collections' },
  { id: 'learning', label: 'My Learning', icon: GraduationCap, href: '/learning' },
];

export function Sidebar() {
  const [activeNav, setActiveNav] = useState('home');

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
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm transition-colors',
                    isActive
                      ? 'font-semibold text-[var(--color-text-primary)]'
                      : 'font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
