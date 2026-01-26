'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CarouselArrowButtonProps {
  /** Direction of the arrow - determines which chevron icon to show */
  direction: 'left' | 'right';
  /** Controls fade animation - button fades in when true, fades out when false */
  visible: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Additional CSS classes for positioning and customization */
  className?: string;
}

/**
 * Circular arrow button for carousel navigation with Framer Motion fade animation.
 * 40x40px with white background and shadow. Use className for positioning.
 */
export function CarouselArrowButton({
  direction,
  visible,
  onClick,
  disabled,
  className,
}: CarouselArrowButtonProps) {
  const Icon = direction === 'left' ? ChevronLeft : ChevronRight;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClick}
          disabled={disabled}
          className={cn(
            'w-10 h-10 rounded-full',
            'bg-[var(--color-bg-card)] shadow-lg',
            'flex items-center justify-center',
            'text-[var(--color-text-primary)]',
            'hover:bg-[var(--color-bg-hover)]',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]',
            'transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          aria-label={direction === 'left' ? 'Previous' : 'Next'}
        >
          <Icon className="w-5 h-5" strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
