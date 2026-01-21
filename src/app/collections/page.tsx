'use client';

import { PageLayout } from '@/components/layout';
import { ContentCard } from '@/components/feed';
import { Button } from '@/components/ui';
import { useSavedContent } from '@/context';
import type { ContentCard as ContentCardType } from '@/types';

export default function CollectionsPage() {
  const { savedContent, toggleSave } = useSavedContent();

  const displayedContent = savedContent.slice(0, 5);

  const handleCardClick = (card: ContentCardType) => {
    // TODO: Open detail modal in Phase 3
    console.log('Card clicked:', card.title);
  };

  return (
    <PageLayout>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Your saved ideas
        </h1>
        <Button className="rounded-full font-bold px-3 py-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4 mr-1.5">
            <rect
              x="3"
              y="11"
              width="18"
              height="11"
              rx="2"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7 11V7a5 5 0 0110 0v4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Create
        </Button>
      </div>

      {/* Content Grid or Empty State */}
      {displayedContent.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[var(--color-text-secondary)]">
            No saved ideas yet. Browse the feed and bookmark content you want to revisit.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {displayedContent.map((card) => (
            <ContentCard
              key={card.id}
              card={card}
              onSave={toggleSave}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
}
