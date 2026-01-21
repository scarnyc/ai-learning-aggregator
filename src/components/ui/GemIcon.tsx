interface GemIconProps {
  size?: number;
  className?: string;
}

export function GemIcon({ size = 24, className = '' }: GemIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#1CB0F6"
      stroke="#111111"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer gem silhouette - classic diamond shape */}
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      {/* Top facet line */}
      <path d="M2 9h20" fill="none" />
      {/* Left inner facet */}
      <path d="M12 21L6 9" fill="none" />
      {/* Right inner facet */}
      <path d="M12 21l6-12" fill="none" />
    </svg>
  );
}
