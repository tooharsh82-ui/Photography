interface SectionLabelProps {
  text: string;
  variant?: 'light' | 'dark';
  withDot?: boolean;
  className?: string;
}

export function SectionLabel({
  text,
  variant = 'light',
  withDot = false,
  className = '',
}: SectionLabelProps) {
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {withDot && (
        <span
          aria-hidden="true"
          className={`h-2 w-2 shrink-0 rounded-full ${
            isDark ? 'bg-[#C084FC] shadow-[0_0_10px_rgba(192,132,252,0.75)]' : 'bg-[#7C3AED]'
          }`}
        />
      )}
      <span
        className={`shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
          isDark ? 'text-[#C084FC]' : 'text-[#7C3AED]'
        }`}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`h-px w-16 sm:w-24 ${isDark ? 'bg-white/20' : 'bg-[#E5D5FB]'}`}
      />
    </div>
  );
}
