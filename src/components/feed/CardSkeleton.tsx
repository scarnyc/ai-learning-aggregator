export function CardSkeleton() {
  return (
    <div className="bg-[var(--color-bg-card)] rounded-[var(--radius-lg)] overflow-hidden animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-video bg-[var(--color-bg-elevated)]" />

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-5 bg-[var(--color-bg-elevated)] rounded w-3/4" />
        <div className="h-5 bg-[var(--color-bg-elevated)] rounded w-1/2" />

        {/* Source */}
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[var(--color-bg-elevated)] rounded-full" />
          <div className="h-3 bg-[var(--color-bg-elevated)] rounded w-24" />
        </div>

        {/* Summary bullets */}
        <div className="space-y-2 pt-2">
          <div className="h-3 bg-[var(--color-bg-elevated)] rounded w-full" />
          <div className="h-3 bg-[var(--color-bg-elevated)] rounded w-5/6" />
          <div className="h-3 bg-[var(--color-bg-elevated)] rounded w-4/6" />
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-2">
          <div className="h-8 bg-[var(--color-bg-elevated)] rounded w-20" />
          <div className="h-8 bg-[var(--color-bg-elevated)] rounded w-16" />
        </div>
      </div>
    </div>
  );
}
