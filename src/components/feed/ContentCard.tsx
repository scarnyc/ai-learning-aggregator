'use client';

import { motion } from 'motion/react';
import { IconButton } from '@/components/ui';
import type { ContentCard as ContentCardType } from '@/types';

// Custom icons matching sidebar style
interface IconProps {
  className?: string;
  filled?: boolean;
}

function BookmarkIcon({ className, filled }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CommentIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="15 3 21 3 21 9"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="10"
        y1="14"
        x2="21"
        y2="3"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ContentCardProps {
  card: ContentCardType;
  onSave?: (id: string) => void;
  onClick?: (card: ContentCardType) => void;
}

export function ContentCard({ card, onSave, onClick }: ContentCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="bg-[var(--color-bg-card)] rounded-[var(--radius-lg)] overflow-hidden cursor-pointer group shadow-sm hover:shadow-lg mb-4"
      onClick={() => onClick?.(card)}
    >
      {/* Image */}
      <div className="relative aspect-video">
        <img
          src={card.imageUrl}
          alt={card.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-base font-semibold text-[var(--color-text-primary)] line-clamp-2 mb-2">
          {card.title}
        </h3>

        {/* Source */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={card.source.favicon}
            alt={card.source.name}
            className="w-4 h-4 rounded"
          />
          <span className="text-sm text-[var(--color-text-secondary)]">
            {card.source.name}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border-subtle)]">
          <div className="flex items-center gap-1">
            <IconButton
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onSave?.(card.id);
              }}
              className={card.isSaved ? 'text-[var(--color-primary)]' : ''}
            >
              <BookmarkIcon className="w-4 h-4" filled={card.isSaved} />
            </IconButton>
            <IconButton size="sm" onClick={(e) => e.stopPropagation()}>
              <CommentIcon className="w-4 h-4" />
            </IconButton>
            <span className="text-xs text-[var(--color-text-muted)] -ml-1">
              {card.commentCount}
            </span>
            <IconButton size="sm" onClick={(e) => {
              e.stopPropagation();
              window.open(card.externalUrl, '_blank', 'noopener,noreferrer');
            }}>
              <ExternalLinkIcon className="w-4 h-4" />
            </IconButton>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
