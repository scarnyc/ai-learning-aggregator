'use client';

import { Search } from 'lucide-react';
import { StreakIcon, GemIcon } from '@/components/ui';
import { mockUser } from '@/data/mock-user';

// Profile icon - circle with initial letter
function ProfileIcon({ size = 32, initial = 'W' }: { size?: number; initial?: string }) {
  return (
    <div
      className="rounded-full flex items-center justify-center cursor-pointer"
      style={{
        width: size,
        height: size,
        backgroundColor: '#F5DEB3', // Warm beige/wheat color
      }}
    >
      <span
        className="font-medium text-[var(--color-text-primary)]"
        style={{ fontSize: size * 0.5 }}
      >
        {initial}
      </span>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 bg-[var(--color-bg-primary)] border-b border-[var(--color-border-subtle)]">
      <div className="h-full px-6 flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-0.5 flex-shrink-0">
          <span className="text-lg font-semibold text-[var(--color-text-primary)]">Learn</span>
          <div className="w-7 h-7 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
        </div>

        {/* Search Bar - Pinterest style pill */}
        <div className="flex-1 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" strokeWidth={2.5} />
            <input
              type="text"
              placeholder="Search"
              className="w-full h-12 pl-12 pr-4 bg-[var(--color-search-bg)] rounded-full text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
            />
          </div>
        </div>

        {/* Right section: Gamification + Avatar */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Streak */}
          <div className="flex items-center gap-1 text-sm" title="Current streak">
            <StreakIcon size={24} />
            <span className="font-bold text-[var(--color-streak-text)]">{mockUser.stats.streak}</span>
          </div>

          {/* Gems/XP */}
          <div className="flex items-center gap-1 text-sm" title="Total XP">
            <GemIcon size={24} />
            <span className="font-bold text-[var(--color-gem-text)]">{mockUser.stats.gems}</span>
          </div>

          {/* Profile */}
          <ProfileIcon size={32} />
        </div>
      </div>
    </header>
  );
}
