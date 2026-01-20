interface GemIconProps {
  size?: number;
  className?: string;
}

export function GemIcon({ size = 28, className = '' }: GemIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Gradient for the hexagon background */}
        <linearGradient id="gemBgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1CB0F6" />
          <stop offset="100%" stopColor="#1899D6" />
        </linearGradient>
        {/* Gradient for the gem facets */}
        <linearGradient id="gemFacetGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#89E0FF" />
        </linearGradient>
      </defs>

      {/* Hexagonal background */}
      <path
        d="M16 1L29 8.5V23.5L16 31L3 23.5V8.5L16 1Z"
        fill="url(#gemBgGradient)"
      />

      {/* Gem/crystal shape - faceted design */}
      {/* Top facet */}
      <path
        d="M16 8L22 12L16 14L10 12L16 8Z"
        fill="#FFFFFF"
        opacity="0.95"
      />

      {/* Left facet */}
      <path
        d="M10 12L16 14L16 22L10 18L10 12Z"
        fill="url(#gemFacetGradient)"
        opacity="0.85"
      />

      {/* Right facet */}
      <path
        d="M22 12L22 18L16 22L16 14L22 12Z"
        fill="#89E0FF"
        opacity="0.7"
      />

      {/* Bottom point */}
      <path
        d="M16 22L10 18L16 24L22 18L16 22Z"
        fill="#FFFFFF"
        opacity="0.6"
      />

      {/* Highlight sparkle */}
      <circle cx="12" cy="11" r="1" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}
