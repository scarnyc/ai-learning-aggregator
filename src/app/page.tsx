'use client';

import { useState } from 'react';
import { PageLayout } from '@/components/layout';
import { MasonryGrid, ContentCard } from '@/components/feed';
import { mockContent } from '@/data/mock-content';
import type { ContentCard as ContentCardType } from '@/types';

export default function Home() {
  const [content, setContent] = useState(mockContent);

  const handleSave = (id: string) => {
    setContent((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, isSaved: !card.isSaved } : card
      )
    );
  };

  const handleCardClick = (card: ContentCardType) => {
    // TODO: Open detail modal in Phase 3
    console.log('Card clicked:', card.title);
  };

  return (
    <PageLayout>
      {/* Feed Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Daily Picks
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          Curated AI content just for you
        </p>
      </div>

      {/* Masonry Grid */}
      <MasonryGrid>
        {content.map((card) => (
          <ContentCard
            key={card.id}
            card={card}
            onSave={handleSave}
            onClick={handleCardClick}
          />
        ))}
      </MasonryGrid>
    </PageLayout>
  );
}
