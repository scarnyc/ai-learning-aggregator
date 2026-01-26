'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { ContentCard } from '@/components/feed';
import { CarouselArrowButton } from '@/components/ui';
import type { ContentCard as ContentCardType } from '@/types';

interface ContentCarouselProps {
  /** HTML id for anchor link navigation */
  id?: string;
  title: string;
  items: ContentCardType[];
  onSave: (id: string) => void;
  onCardClick: (card: ContentCardType) => void;
}

export function ContentCarousel({
  id,
  title,
  items,
  onSave,
  onCardClick,
}: ContentCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScrollPosition = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const scrollThreshold = 10;

    setShowLeftArrow(scrollLeft > scrollThreshold);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - scrollThreshold);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Check initial state
    checkScrollPosition();

    // Add scroll listener
    container.addEventListener('scroll', checkScrollPosition, { passive: true });

    // Check on resize
    const resizeObserver = new ResizeObserver(checkScrollPosition);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener('scroll', checkScrollPosition);
      resizeObserver.disconnect();
    };
  }, [checkScrollPosition, items]);

  const scroll = useCallback((direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth - 100;
    const targetScroll =
      direction === 'left'
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    });
  }, []);

  if (items.length === 0) return null;

  return (
    <section id={id} className="relative scroll-mt-24">
      {/* Section Header */}
      <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-4 px-1">
        {title}
      </h2>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Gradient Fade */}
        <div
          className={`
            absolute left-0 top-0 bottom-0 w-16 z-[5]
            bg-gradient-to-r from-[var(--color-bg-primary)] to-transparent
            pointer-events-none transition-opacity duration-200
            ${showLeftArrow ? 'opacity-100' : 'opacity-0'}
          `}
        />

        {/* Right Gradient Fade */}
        <div
          className={`
            absolute right-0 top-0 bottom-0 w-16 z-[5]
            bg-gradient-to-l from-[var(--color-bg-primary)] to-transparent
            pointer-events-none transition-opacity duration-200
            ${showRightArrow ? 'opacity-100' : 'opacity-0'}
          `}
        />

        {/* Left Arrow */}
        <CarouselArrowButton
          direction="left"
          visible={showLeftArrow}
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10"
        />

        {/* Right Arrow */}
        <CarouselArrowButton
          direction="right"
          visible={showRightArrow}
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10"
        />

        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 -mb-2 scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {items.map((card) => (
            <div
              key={card.id}
              className="w-[280px] flex-shrink-0 snap-start"
            >
              <ContentCard
                card={card}
                onSave={onSave}
                onClick={onCardClick}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
