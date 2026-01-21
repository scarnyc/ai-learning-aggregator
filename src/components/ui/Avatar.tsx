import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
  className?: string;
}

const sizeConfig = {
  sm: { className: 'w-6 h-6 text-xs', pixels: 24 },
  md: { className: 'w-8 h-8 text-sm', pixels: 32 },
  lg: { className: 'w-10 h-10 text-base', pixels: 40 },
};

export function Avatar({ src, alt, size = 'md', fallback, className }: AvatarProps) {
  const { className: sizeClassName, pixels } = sizeConfig[size];

  if (!src) {
    return (
      <div
        className={cn(
          'rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-semibold',
          sizeClassName,
          className
        )}
      >
        {fallback || alt.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={pixels}
      height={pixels}
      className={cn('rounded-full object-cover', sizeClassName, className)}
    />
  );
}
