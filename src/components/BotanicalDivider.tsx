interface BotanicalDividerProps {
  light?: boolean;
  className?: string;
}

export function BotanicalDivider({ light = false, className = '' }: BotanicalDividerProps) {
  const lineColor = light ? 'bg-[#D9AD32]/45' : 'bg-[#D9AD32]/65';
  const leafFill = '#72A83B';
  const accentColor = '#D9AD32';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-10 sm:w-16 ${lineColor}`} />
      {/* Left leaf */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
        <path
          d="M20 4C11 4 5 10 4 20C14 19 20 13 20 4Z"
          fill={leafFill}
          fillOpacity="0.85"
        />
      </svg>
      {/* Center roof & mountain crest */}
      <svg width="26" height="20" viewBox="0 0 32 24" fill="none" className="shrink-0">
        <path
          d="M6 14C8 8 12 4 16 4C20 4 24 8 26 14"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M3 19L16 9L29 19"
          stroke={light ? '#FFFFFF' : '#073D25'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="14" y="13.5" width="1.6" height="1.6" fill={accentColor} />
        <rect x="16.4" y="13.5" width="1.6" height="1.6" fill={accentColor} />
        <rect x="14" y="15.9" width="1.6" height="1.6" fill={accentColor} />
        <rect x="16.4" y="15.9" width="1.6" height="1.6" fill={accentColor} />
      </svg>
      {/* Right leaf */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
        <path
          d="M4 4C13 4 19 10 20 20C10 19 4 13 4 4Z"
          fill={leafFill}
          fillOpacity="0.85"
        />
      </svg>
      <span className={`h-px w-10 sm:w-16 ${lineColor}`} />
    </div>
  );
}

/**
 * Brand emblem inspired by the Fortune Nest entrance signage:
 * - Golden-rimmed Wayanad mountain arch
 * - Pitched roof silhouette with 4-pane window
 * - Malabar giant squirrel silhouette on branch (left)
 * - Natural forest leaves (right)
 */
export function BrandEmblem({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" fill="none" className={className} aria-hidden="true">
      {/* Golden Mountain Arch */}
      <path
        d="M15 30C17 17 24 9 33 9C42 9 49 17 51 30"
        stroke="#D9AD32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Mountain peak silhouette inside arch */}
      <path
        d="M21 27L31 15L38 22L42 18L47 27"
        stroke="#72A83B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pitched House Roof */}
      <path
        d="M11 38L33 22L53 38"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 4-pane Window */}
      <rect x="30.2" y="29" width="2.2" height="2.2" fill="#F7F2E5" />
      <rect x="33.4" y="29" width="2.2" height="2.2" fill="#F7F2E5" />
      <rect x="30.2" y="32.2" width="2.2" height="2.2" fill="#F7F2E5" />
      <rect x="33.4" y="32.2" width="2.2" height="2.2" fill="#F7F2E5" />
      {/* Malabar Giant Squirrel & Branch (Left) */}
      <path
        d="M6 36C9 33 13 31 18 30"
        stroke="#72A83B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M13 28C11.5 25.5 13 22.5 16 22C17.5 21.8 18.5 22.8 18 24C17.5 25.2 15.5 26.5 14 28Z"
        fill="#D9AD32"
      />
      <path
        d="M12.5 28.5C9.5 30.5 7.5 34.5 7 39.5"
        stroke="#D9AD32"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Leaves (Right) */}
      <path
        d="M57 25C52 25 49 28 48 33C53 32 56 29 57 25Z"
        fill="#72A83B"
      />
      <path
        d="M59 31C55 31 52 33.5 51 37C55 36.5 58 34 59 31Z"
        fill="#72A83B"
        fillOpacity="0.85"
      />
    </svg>
  );
}
