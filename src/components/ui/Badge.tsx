import { cn } from '@/lib/utils';
import { CONTENT_TYPE_COLORS } from '@/lib/constants';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'content-type';
  contentType?: string;
  className?: string;
}

export function Badge({ children, variant = 'default', contentType, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-[var(--radius-sm)]',
        variant === 'default' && 'bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)]',
        variant === 'content-type' && contentType && CONTENT_TYPE_COLORS[contentType],
        className
      )}
    >
      {children}
    </span>
  );
}
