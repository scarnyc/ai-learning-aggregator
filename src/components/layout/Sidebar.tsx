'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Pinterest-style icons - exact match to reference
interface IconProps {
  className?: string;
  filled?: boolean;
}

// Home icon - outline with door (inactive), filled with smile (active)
function HomeIcon({ className, filled }: IconProps) {
  if (filled) {
    // Active state: filled house with smile
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <path
          d="M3 10.5L12 3l9 7.5V20a2 2 0 01-2 2H5a2 2 0 01-2-2V10.5z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Smile */}
        <path
          d="M8 15c1.5 2 6.5 2 8 0"
          stroke="white"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }
  // Inactive state: outline house with door
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M3 10.5L12 3l9 7.5V20a2 2 0 01-2 2H5a2 2 0 01-2-2V10.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <rect x="9" y="14" width="6" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

// Explore icon - circle with rounded diamond and center dot
function ExploreIcon({ className, filled }: IconProps) {
  if (filled) {
    // Active: filled circle with white rounded diamond and dot
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <circle cx="12" cy="12" r="10" fill="currentColor" stroke="currentColor" strokeWidth={2} />
        {/* Rounded diamond */}
        <rect
          x="7.5"
          y="7.5"
          width="9"
          height="9"
          rx="2"
          fill="white"
          transform="rotate(45 12 12)"
        />
        {/* Center dot */}
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  // Inactive: outline circle with rounded diamond and dot
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth={2} />
      {/* Rounded diamond */}
      <rect
        x="7.5"
        y="7.5"
        width="9"
        height="9"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        transform="rotate(45 12 12)"
      />
      {/* Center dot */}
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

// Collections icon - bookmark shape (matches cards)
function CollectionsIcon({ className, filled }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Create icon - rounded square with plus sign
function CreateIcon({ className, filled }: IconProps) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" stroke="currentColor" strokeWidth={2} />
        <line x1="12" y1="8" x2="12" y2="16" stroke="white" strokeWidth={2} strokeLinecap="round" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="white" strokeWidth={2} strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth={2} />
      <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
      <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

const mainNavItems = [
  { id: 'home', label: 'Home', icon: HomeIcon, href: '/' },
  { id: 'explore', label: 'Explore', icon: ExploreIcon, href: '/explore' },
  { id: 'collections', label: 'Your collections', icon: CollectionsIcon, href: '/collections' },
];

interface SidebarProps {
  onCreateClick?: () => void;
}

// Explore category links for hover menu
const exploreCategories = [
  { label: 'Trending tweets', anchor: '#tweets' },
  { label: 'The latest news', anchor: '#news' },
  { label: 'Trending repos', anchor: '#repos' },
  { label: 'New papers', anchor: '#papers' },
  { label: 'New videos', anchor: '#videos' },
  { label: 'New courses', anchor: '#courses' },
];

export function Sidebar({ onCreateClick }: SidebarProps) {
  const pathname = usePathname();
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showExploreMenu, setShowExploreMenu] = useState(false);

  const isActive = (href: string) => {
    // When Create dropdown is open, no nav item is active
    if (showCreateMenu) return false;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const handleCreateClick = () => {
    if (onCreateClick) {
      onCreateClick();
    } else {
      setShowCreateMenu(!showCreateMenu);
    }
  };

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-20 z-40 bg-[var(--color-bg-primary)] border-r border-[var(--color-border-subtle)] overflow-visible">
      <nav className="p-3 flex flex-col gap-3">
        {/* Main Navigation - Pinterest-style icons */}
        <ul className="space-y-3">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            // Explore gets special hover menu treatment
            if (item.id === 'explore') {
              return (
                <li key={item.id}>
                  <div
                    className="relative"
                    onMouseEnter={() => setShowExploreMenu(true)}
                    onMouseLeave={() => setShowExploreMenu(false)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'group relative w-12 h-12 mx-auto flex items-center justify-center rounded-xl transition-all duration-200',
                        active
                          ? 'text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                      )}
                      aria-label={item.label}
                    >
                      <Icon className="w-7 h-7" filled={active} />
                    </Link>
                    {/* Explore hover menu */}
                    {showExploreMenu && (
                      <div className="absolute left-full ml-3 top-0 bg-white rounded-xl shadow-xl border border-[var(--color-border-subtle)] py-2 min-w-[180px] z-50">
                        {exploreCategories.map((cat) => (
                          <Link
                            key={cat.anchor}
                            href={`/explore${cat.anchor}`}
                            className="block px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors"
                            onClick={() => setShowExploreMenu(false)}
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              );
            }

            // Regular nav items
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    'group relative w-12 h-12 mx-auto flex items-center justify-center rounded-xl transition-all duration-200',
                    active
                      ? 'text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'
                  )}
                  aria-label={item.label}
                >
                  <Icon className="w-7 h-7" filled={active} />
                  {/* Tooltip */}
                  <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="w-8 mx-auto border-t border-[var(--color-border-subtle)]" />

        {/* Create Button with dropdown menu */}
        <div className="relative">
          <button
            onClick={handleCreateClick}
            className="group relative w-12 h-12 mx-auto flex items-center justify-center rounded-xl text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-all duration-200"
            aria-label="Create"
            aria-expanded={showCreateMenu}
            aria-haspopup="menu"
          >
            <CreateIcon className="w-7 h-7" filled={showCreateMenu} />
            {/* Tooltip - only show when menu is closed */}
            {!showCreateMenu && (
              <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--color-text-primary)] text-white text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
                Create
              </span>
            )}
          </button>

          {/* Create dropdown menu */}
          {showCreateMenu && (
            <>
              {/* Backdrop to close menu */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowCreateMenu(false)}
              />
              {/* Menu */}
              <div className="absolute left-full ml-3 top-0 bg-white rounded-xl shadow-xl border border-[var(--color-border-subtle)] py-2 min-w-[180px] z-50">
                <button
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors"
                  onClick={() => {
                    setShowCreateMenu(false);
                    // TODO: Handle create track action
                  }}
                >
                  Create Track
                </button>
                <button
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors"
                  onClick={() => {
                    setShowCreateMenu(false);
                    // TODO: Handle create collection action
                  }}
                >
                  Create Collection
                </button>
              </div>
            </>
          )}
        </div>
      </nav>
    </aside>
  );
}
