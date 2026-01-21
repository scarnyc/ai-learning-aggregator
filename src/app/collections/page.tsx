'use client';

import { useState } from 'react';
import { PageLayout } from '@/components/layout';
import { ContentCard } from '@/components/feed';
import { mockContent } from '@/data/mock-content';
import type { ContentCard as ContentCardType } from '@/types';

export default function CollectionsPage() {
  const [content, setContent] = useState(mockContent);

  const savedContent = content.filter((card) => card.isSaved).slice(0, 5);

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
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Your saved ideas
        </h1>
      </div>

      {/* Content Grid or Empty State */}
      {savedContent.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[var(--color-text-secondary)]">
            No saved ideas yet. Browse the feed and bookmark content you want to revisit.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {savedContent.map((card) => (
            <ContentCard
              key={card.id}
              card={card}
              onSave={handleSave}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
}
