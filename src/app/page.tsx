'use client';

import { PageLayout } from '@/components/layout';
import { MasonryGrid, ContentCard } from '@/components/feed';
import { useSavedContent } from '@/context';
import type { ContentCard as ContentCardType } from '@/types';

export default function Home() {
  const { content, toggleSave } = useSavedContent();

  const handleCardClick = (card: ContentCardType) => {
    // TODO: Open detail modal in Phase 3
    console.log('Card clicked:', card.title);
  };

  return (
    <PageLayout>
      {/* Feed Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Picks for you
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          The latest dose of AI, curated just for you.
        </p>
      </div>

      {/* Masonry Grid */}
      <MasonryGrid>
        {content.map((card) => (
          <ContentCard
            key={card.id}
            card={card}
            onSave={toggleSave}
            onClick={handleCardClick}
          />
        ))}
      </MasonryGrid>
    </PageLayout>
  );
}
