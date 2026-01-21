interface StreakIconProps {
  size?: number;
  className?: string;
}

export function StreakIcon({ size = 24, className = '' }: StreakIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#111111"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Fire shape with multiple flame tips like 🔥 emoji */}
      <path
        d="M12 22c-4 0-7-2.5-7-7 0-2 .5-3.5 1.5-5 .5-.8 1.2-1.8 2-3 .3-.5.7-1 1-1.5.5.8 1 1.5 1.5 2.5.3-.8.8-1.8 1.5-3 .3-.5.7-1.2 1-2 .3.8.7 1.5 1 2 .7 1.2 1.2 2.2 1.5 3 .5-1 1-1.7 1.5-2.5.3.5.7 1 1 1.5.8 1.2 1.5 2.2 2 3 1 1.5 1.5 3 1.5 5 0 4.5-3 7-7 7z"
        fill="#FF9600"
        stroke="#111111"
        strokeWidth={2}
      />
    </svg>
  );
}
