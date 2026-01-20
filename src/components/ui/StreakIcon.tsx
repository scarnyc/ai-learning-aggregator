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

      {/* Main flame shape - thick, chunky Duolingo style */}
      <path
        d="M16 5C16 5 9 11 9 18C9 22 11.5 25 16 25C20.5 25 23 22 23 18C23 11 16 5 16 5ZM16 7C16 7 21 12 21 18C21 20.5 19.5 23 16 23C12.5 23 11 20.5 11 18C11 12 16 7 16 7Z"
        fill="url(#flameGradient)"
        fillRule="evenodd"
      />

      {/* Inner orange flame */}
      <path
        d="M16 10C16 10 12 14 12 18C12 20.5 13.5 22 16 22C18.5 22 20 20.5 20 18C20 14 16 10 16 10Z"
        fill="#FF9600"
      />

      {/* Yellow core */}
      <path
        d="M16 13C16 13 13.5 16 13.5 19C13.5 20.5 14.5 21.5 16 21.5C17.5 21.5 18.5 20.5 18.5 19C18.5 16 16 13 16 13Z"
        fill="#FFC800"
      />

      {/* Bright center highlight */}
      <ellipse cx="16" cy="19" rx="1.5" ry="2" fill="#FFDE00" />
    </svg>
  );
}
