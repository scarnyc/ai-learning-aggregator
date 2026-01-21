'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

// Custom Pinterest-style icons as SVG components
// These match Pinterest's distinctive icon aesthetic

interface IconProps {
  className?: string;
  filled?: boolean;
}

// Home icon - house with subtle interior detail
function HomeIcon({ className, filled }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V10.5z" />
      {filled && (
        <path
          d="M9 15.5c1.5 1 4.5 1 6 0"
          stroke={filled ? 'var(--color-bg-primary)' : 'currentColor'}
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

// Explore icon - circular lens/camera style
function ExploreIcon({ className, filled }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" fill={filled ? 'currentColor' : 'none'} />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill={filled ? 'var(--color-bg-primary)' : 'none'}
        stroke={filled ? 'var(--color-bg-primary)' : 'currentColor'}
      />
      <circle
        cx="12"
        cy="12"
        r="1.5"
        fill={filled ? 'var(--color-bg-primary)' : 'currentColor'}
        stroke="none"
      />
    </svg>
  );
}

// Collections icon - two rounded rectangles side by side
function CollectionsIcon({ className, filled }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="8" height="18" rx="2" />
      <rect x="13" y="3" width="8" height="18" rx="2" />
    </svg>
  );
}

// Create/Plus icon - plus in rounded container
function CreateIcon({ className, filled }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        fill={filled ? 'currentColor' : 'none'}
      />
      <line
        x1="12"
        y1="8"
        x2="12"
        y2="16"
        stroke={filled ? 'var(--color-bg-primary)' : 'currentColor'}
      />
      <line
        x1="8"
        y1="12"
        x2="16"
        y2="12"
        stroke={filled ? 'var(--color-bg-primary)' : 'currentColor'}
      />
    </svg>
  );
}

const mainNavItems = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'explore', label: 'Explore', icon: ExploreIcon },
  { id: 'collections', label: 'Collections', icon: CollectionsIcon },
];

export function Sidebar() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-20 z-40 bg-[var(--color-bg-primary)] border-r border-[var(--color-border-subtle)] overflow-visible">
      <nav className="p-3 flex flex-col gap-3">
        {/* Main Navigation - Pinterest-style icons */}
        <ul className="space-y-3">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={cn(
                    'group relative w-12 h-12 mx-auto flex items-center justify-center rounded-xl transition-all duration-200',
                    isActive
                      ? 'text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                  )}
                  aria-label={item.label}
                >
                  <Icon className="w-7 h-7" filled={isActive} />
                  {/* Tooltip - appears on hover */}
                  <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="w-8 mx-auto border-t border-[var(--color-border-subtle)]" />

        {/* Create Button - Always outlined style */}
        <button
          className="group relative w-12 h-12 mx-auto flex items-center justify-center rounded-xl text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-all duration-200"
          aria-label="Create"
        >
          <CreateIcon className="w-7 h-7" filled={false} />
          {/* Tooltip */}
          <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
            Create
          </span>
        </button>
      </nav>
    </aside>
  );
}
