interface BotanicalDividerProps {
  light?: boolean;
  className?: string;
}

export function BotanicalDivider({ light = false, className = '' }: BotanicalDividerProps) {
  const lineColor = light ? 'bg-[#D9AD32]/40' : 'bg-[#D9AD32]/60';
  const leafColor = light ? '#D9AD32' : '#0B5134';
  const accentColor = '#D9AD32';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M12 3C8 7.5 6 11.5 6 15C6 18.3137 8.68629 21 12 21C15.3137 21 18 18.3137 18 15C18 11.5 16 7.5 12 3Z"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M12 8V21" stroke={leafColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M12 13L15.5 10.5" stroke={accentColor} strokeWidth="1.1" strokeLinecap="round" />
        <path d="M12 15.5L8.5 13" stroke={accentColor} strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}

export function BrandEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" stroke="#D9AD32" strokeWidth="1.3" strokeOpacity="0.85" />
      <path
        d="M24 9C18 15.5 15 21.5 15 27C15 31.9706 19.0294 36 24 36C28.9706 36 33 31.9706 33 27C33 21.5 30 15.5 24 9Z"
        stroke="#D9AD32"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M24 16V37" stroke="#72A83B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 24L29 20" stroke="#D9AD32" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M24 28L19 24" stroke="#D9AD32" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
