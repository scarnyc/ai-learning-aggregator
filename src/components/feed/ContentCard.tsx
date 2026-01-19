'use client';

import { motion } from 'motion/react';
import { Bookmark, MessageCircle, ExternalLink, Bot } from 'lucide-react';
import { Badge, IconButton } from '@/components/ui';
import { RelativeTime } from '@/components/ui/RelativeTime';
import type { ContentCard as ContentCardType } from '@/types';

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
      {/* Image with badge overlay */}
      <div className="relative aspect-video">
        <img
          src={card.imageUrl}
          alt={card.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <Badge variant="content-type" contentType={card.type}>
            {card.type}
          </Badge>
          <Badge><RelativeTime date={card.timestamp} /></Badge>
        </div>
        {card.duration && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 text-xs font-medium bg-black/60 text-white rounded">
            {card.duration}
          </div>
        )}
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

        {/* AI Summary */}
        <div className="border-t border-[var(--color-border-subtle)] pt-3 mb-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Bot className="w-4 h-4 text-[var(--color-primary)]" />
            <span className="text-xs font-medium text-[var(--color-text-muted)]">AI Summary</span>
          </div>
          <ul className="space-y-1">
            {card.aiSummary.slice(0, 3).map((point, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] flex gap-2">
                <span className="text-[var(--color-text-muted)]">•</span>
                <span className="line-clamp-1">{point}</span>
              </li>
            ))}
          </ul>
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
              <Bookmark className={`w-4 h-4 ${card.isSaved ? 'fill-current' : ''}`} />
            </IconButton>
            <IconButton size="sm" onClick={(e) => e.stopPropagation()}>
              <MessageCircle className="w-4 h-4" />
            </IconButton>
            <span className="text-xs text-[var(--color-text-muted)] ml-1">
              {card.commentCount}
            </span>
            <IconButton size="sm" onClick={(e) => e.stopPropagation()}>
              <ExternalLink className="w-4 h-4" />
            </IconButton>
          </div>

          {/* XP Badge */}
          <Badge className="bg-[var(--color-accent-green)]/20 text-[var(--color-accent-green)]">
            +{card.xpReward} XP
          </Badge>
        </div>
      </div>
    </motion.article>
  );
}
