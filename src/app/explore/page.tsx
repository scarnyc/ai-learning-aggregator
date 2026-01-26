'use client';

import { PageLayout } from '@/components/layout';
import { ContentCarousel } from '@/components/feed';
import { useSavedContent } from '@/context';
import { getTrendingByType, getRecentByType } from '@/data/mock-content';
import type { ContentCard as ContentCardType } from '@/types';

// Section configuration with filtering/sorting strategy
const SECTIONS = [
  { title: 'Trending tweets', type: 'TWEET' as const, sort: 'trending', id: 'tweets' },
  { title: 'The latest news', type: 'NEWS' as const, sort: 'recent', id: 'news' },
  { title: 'Trending repos', type: 'REPO' as const, sort: 'trending', id: 'repos' },
  { title: 'New papers', type: 'PAPER' as const, sort: 'recent', id: 'papers' },
  { title: 'New videos', type: 'VIDEO' as const, sort: 'recent', id: 'videos' },
  { title: 'New courses', type: 'COURSE' as const, sort: 'recent', id: 'courses' },
] as const;

export default function ExplorePage() {
  const { content, toggleSave } = useSavedContent();

  const handleCardClick = (card: ContentCardType) => {
    // TODO: Open detail modal in Phase 3
    console.log('Card clicked:', card.title);
  };

  // Get items for each section, applying the correct saved state from context
  const getSectionItems = (
    type: (typeof SECTIONS)[number]['type'],
    sort: 'trending' | 'recent'
  ) => {
    const baseItems = sort === 'trending'
      ? getTrendingByType(type)
      : getRecentByType(type);

    // Map to ensure saved state is in sync with context
    return baseItems.map((item) => {
      const contextItem = content.find((c) => c.id === item.id);
      return contextItem || item;
    });
  };

  return (
    <PageLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Explore the best of AI
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          Discover what's trending in AI news by category.
        </p>
      </div>

      {/* Category Carousels */}
      <div className="space-y-10">
        {SECTIONS.map((section) => (
          <ContentCarousel
            key={section.title}
            id={section.id}
            title={section.title}
            items={getSectionItems(section.type, section.sort)}
            onSave={toggleSave}
            onCardClick={handleCardClick}
          />
        ))}
      </div>
    </PageLayout>
  );
}
