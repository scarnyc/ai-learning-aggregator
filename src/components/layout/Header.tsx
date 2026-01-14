'use client';

import { Search } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { mockUser } from '@/data/mock-user';

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 bg-[var(--color-bg-primary)] border-b border-[var(--color-border-subtle)]">
      <div className="h-full px-6 flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="text-lg font-semibold text-[var(--color-text-primary)]">Learn</span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" />
            <input
              type="text"
              placeholder="Search papers, repos, courses..."
              className="w-full h-10 pl-10 pr-16 bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] rounded-[var(--radius-md)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-focus)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-elevated)] rounded border border-[var(--color-border-subtle)]">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right section: Gamification + Avatar */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Streak */}
          <div className="flex items-center gap-1.5 text-sm" title="Current streak">
            <span>🔥</span>
            <span className="font-medium text-[var(--color-text-primary)]">{mockUser.stats.streak}</span>
          </div>

          {/* Gems/XP */}
          <div className="flex items-center gap-1.5 text-sm" title="Total XP">
            <span>💎</span>
            <span className="font-medium text-[var(--color-accent-green)]">{mockUser.stats.gems}</span>
          </div>

          {/* Avatar */}
          <Avatar
            src={mockUser.avatar}
            alt={mockUser.name}
            size="md"
          />
        </div>
      </div>
    </header>
  );
}
