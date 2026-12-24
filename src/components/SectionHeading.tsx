import { BotanicalDivider } from './BotanicalDivider';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: 'center' | 'left';
  showDivider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = 'center',
  showDivider = true,
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClasses}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.24em] ${
            light ? 'text-[#D9AD32]' : 'text-[#0B5134]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-serif text-3xl font-semibold sm:text-4xl ${
          light ? 'text-white' : 'text-[#073D25]'
        }`}
      >
        {title}
      </h2>
      {showDivider && (
        <BotanicalDivider
          light={light}
          className={`my-5 ${align === 'left' ? '!justify-start' : ''}`}
        />
      )}
      {subtitle && (
        <p
          className={`mt-2 text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#F7F2E5]/85' : 'text-[#073D25]/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
