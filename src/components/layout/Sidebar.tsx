'use client';

import {
  Home,
  Compass,
  Bookmark,
  GraduationCap,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const mainNavItems = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'explore', label: 'Explore', icon: Compass, href: '/explore' },
  { id: 'collections', label: 'Collections', icon: Bookmark, href: '/collections' },
  { id: 'learning', label: 'My Learning', icon: GraduationCap, href: '/learning' },
];

export function Sidebar() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-20 z-40 bg-[var(--color-bg-primary)] border-r border-[var(--color-border-subtle)] overflow-visible">
      <nav className="p-3">
        {/* Create Button */}
        <button
          className="group relative w-full flex items-center justify-center p-3 mb-4 rounded-[var(--radius-md)] border-2 border-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-all duration-200"
          aria-label="Create"
        >
          <Plus className="w-6 h-6 text-[var(--color-text-primary)]" strokeWidth={2} />
          {/* Tooltip */}
          <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
            Create
          </span>
        </button>

        {/* Main Navigation - Icon only with hover tooltips */}
        <ul className="space-y-2">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={cn(
                    'group relative w-full flex items-center justify-center p-3 rounded-[var(--radius-md)] transition-all duration-200',
                    isActive
                      ? 'bg-[var(--color-bg-hover)] text-[var(--color-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                  )}
                  aria-label={item.label}
                >
                  <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                  {/* Tooltip - appears on hover */}
                  <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
