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

      {/* Main flame shape - playful, rounded */}
      <path
        d="M16 6C16 6 12 10 12 15C12 16.5 12.5 17.8 13.3 18.8C12.5 17.5 12.5 15.5 14 13.5C14 13.5 14 17 16 19C18 17 18 13.5 18 13.5C19.5 15.5 19.5 17.5 18.7 18.8C19.5 17.8 20 16.5 20 15C20 10 16 6 16 6Z"
        fill="url(#flameGradient)"
      />

      {/* Inner flame for depth */}
      <path
        d="M16 10C16 10 14 13 14 16C14 17 14.3 17.8 14.8 18.4C14.3 17.5 14.5 16 15.5 14.5C15.5 14.5 15.5 17 16 18.5C16.5 17 16.5 14.5 16.5 14.5C17.5 16 17.7 17.5 17.2 18.4C17.7 17.8 18 17 18 16C18 13 16 10 16 10Z"
        fill="url(#flameInner)"
      />

      {/* Bright center highlight */}
      <ellipse cx="16" cy="17" rx="1.5" ry="2.5" fill="#FFDE00" opacity="0.8" />
    </svg>
  );
}
