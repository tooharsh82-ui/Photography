import {useState} from 'react';
import {Camera} from 'lucide-react';
import {resolveAssetUrl} from '../data/site';

interface ImageSlotProps {
  src: string;
  alt: string;
  placeholderLabel: string;
  className?: string;
  imgClassName?: string;
  variant?: 'frame' | 'editorial';
  compact?: boolean;
  hint?: string;
}

export function ImageSlot({
  src,
  alt,
  placeholderLabel,
  className = '',
  imgClassName = '',
  variant = 'frame',
  compact = false,
  hint,
}: ImageSlotProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);
  const showImage = Boolean(resolvedSrc) && !hasError;

  if (showImage) {
    return (
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt || placeholderLabel}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-center ${
        variant === 'editorial' ? 'bg-placeholder-editorial' : 'bg-placeholder-frame'
      } ${className}`}
    >
      {/* Subtle architectural lens framing lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 500"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="28" y="28" width="344" height="444" rx="18" stroke="#C084FC" strokeWidth="0.8" strokeDasharray="4 6" />
        <circle cx="200" cy="250" r="105" stroke="#C084FC" strokeWidth="0.7" />
        <circle cx="200" cy="250" r="145" stroke="#7C3AED" strokeWidth="0.6" strokeOpacity="0.6" />
      </svg>

      <div className="relative z-10 flex flex-col items-center px-4">
        <div
          className={`flex items-center justify-center rounded-full border border-[#C084FC]/30 bg-white/8 text-[#E9D5FF] backdrop-blur-xs ${
            compact ? 'mb-2 h-8 w-8' : 'mb-3.5 h-12 w-12'
          }`}
        >
          <Camera className={compact ? 'h-3.5 w-3.5' : 'h-5 w-5'} aria-hidden="true" />
        </div>
        <span
          className={`font-mono font-medium tracking-[0.14em] text-[#F5EEFF] ${
            compact ? 'text-[10px]' : 'text-xs sm:text-[13px]'
          }`}
        >
          {placeholderLabel}
        </span>
        {hint && !compact && (
          <span className="mt-1.5 font-sans text-[11px] text-[#D9CFEA]/75">{hint}</span>
        )}
      </div>
    </div>
  );
}
