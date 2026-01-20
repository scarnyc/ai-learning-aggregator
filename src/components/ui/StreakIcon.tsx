interface StreakIconProps {
  size?: number;
  className?: string;
}

export function StreakIcon({ size = 28, className = '' }: StreakIconProps) {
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
        {/* Gradient for the flame - orange to yellow */}
        <linearGradient id="flameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FF4B00" />
          <stop offset="50%" stopColor="#FF9600" />
          <stop offset="100%" stopColor="#FFC800" />
        </linearGradient>
        {/* Inner flame highlight */}
        <linearGradient id="flameInner" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FF9600" />
          <stop offset="100%" stopColor="#FFDE00" />
        </linearGradient>
      </defs>

      {/* Dark red-brown circular background */}
      <circle cx="16" cy="16" r="16" fill="#CE3C25" />

      {/* Main flame shape - larger, playful, rounded */}
      <path
        d="M16 4C16 4 10 10 10 17C10 19.5 11 21.5 12.5 23C11 21 11 18 13.5 15C13.5 15 13.5 20 16 23C18.5 20 18.5 15 18.5 15C21 18 21 21 19.5 23C21 21.5 22 19.5 22 17C22 10 16 4 16 4Z"
        fill="url(#flameGradient)"
      />

      {/* Inner flame for depth */}
      <path
        d="M16 9C16 9 13 13 13 18C13 19.5 13.5 20.8 14.3 21.8C13.5 20 13.8 18 15 15.5C15 15.5 15 19.5 16 22C17 19.5 17 15.5 17 15.5C18.2 18 18.5 20 17.7 21.8C18.5 20.8 19 19.5 19 18C19 13 16 9 16 9Z"
        fill="url(#flameInner)"
      />

      {/* Bright center highlight */}
      <ellipse cx="16" cy="19" rx="2" ry="3" fill="#FFDE00" opacity="0.8" />
    </svg>
  );
}
