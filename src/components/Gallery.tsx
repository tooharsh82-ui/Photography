import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {site} from '../data/site';
import {ImageSlot} from './ImageSlot';
import {Reveal} from './Reveal';
import {SectionLabel} from './SectionLabel';

/**
 * Editorial 12-column spans for exactly 7 gallery items with ZERO empty gaps:
 * Row 1 (desktop): 7 + 5 = 12
 * Row 2 (desktop): 4 + 4 + 4 = 12
 * Row 3 (desktop): 5 + 7 = 12
 * Tablet (2-col): item 0 spans 2, items 1-6 form 3 even pairs.
 */
const GRID_LAYOUT = [
  'md:col-span-2 lg:col-span-7 h-[320px] sm:h-[380px] lg:h-[430px]',
  'md:col-span-1 lg:col-span-5 h-[320px] sm:h-[360px] lg:h-[430px]',
  'md:col-span-1 lg:col-span-4 h-[320px] sm:h-[360px]',
  'md:col-span-1 lg:col-span-4 h-[320px] sm:h-[360px]',
  'md:col-span-1 lg:col-span-4 h-[320px] sm:h-[360px]',
  'md:col-span-1 lg:col-span-5 h-[320px] sm:h-[360px]',
  'md:col-span-1 lg:col-span-7 h-[320px] sm:h-[360px]',
];

export function Gallery() {
  const items = site.gallery.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openItem = (index: number) => setActiveIndex(index);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX > 0) {
      showPrev();
    } else {
      showNext();
    }
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-20 bg-white pt-6 pb-20 sm:pt-8 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel text={site.gallery.label} />
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.02em] text-[#111111]">
            {site.gallery.headingPrimary}{' '}
            <span className="font-serif text-[1.1em] font-medium italic text-[#7C3AED]">
              {site.gallery.headingAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#6B6B76] sm:text-base">
            {site.gallery.intro}
          </p>
          <div className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-[#7C3AED]">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#7C3AED]" />
            <span>{site.gallery.hint}</span>
          </div>
        </Reveal>

        {/* Editorial grid: 7 slots, zero empty gaps */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index * 0.04, 0.2)}
              className={GRID_LAYOUT[index] || 'md:col-span-1 lg:col-span-4 h-[340px]'}
            >
              <button
                type="button"
                onClick={() => openItem(index)}
                aria-label={`Open ${item.badge} — ${item.title} in full screen`}
                className="group relative block h-full w-full overflow-hidden rounded-[24px] text-left shadow-[0_10px_30px_rgba(34,11,69,0.08)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] sm:rounded-[28px]"
              >
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ImageSlot
                    src={item.src}
                    alt={item.alt}
                    placeholderLabel={item.placeholderLabel}
                    variant={index % 2 === 0 ? 'frame' : 'editorial'}
                  />
                </div>

                {/* Top-left violet badge */}
                <span className="absolute top-4 left-4 z-10 inline-flex items-center whitespace-nowrap rounded-full bg-[#7C3AED] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-white shadow-md">
                  {item.badge}
                </span>

                {/* Expand affordance on hover/focus */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#11081E]/60 text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>

                {/* Bottom title overlay with strong contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120624]/90 via-[#120624]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                  <p className="text-base font-semibold tracking-tight text-white sm:text-lg">
                    {item.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-screen lightbox with swipe, keyboard & prev/next controls */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.badge} full screen viewer`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F071A]/95 p-4 text-white backdrop-blur-md sm:p-6"
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#7C3AED] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-white">
                  {activeItem.badge}
                </span>
                <span className="hidden font-mono text-xs text-[#D9CFEA] tabular-nums sm:inline">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close full screen viewer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center frame with prev/next buttons */}
            <div
              className="relative my-4 flex flex-1 items-center justify-center gap-2 sm:gap-6"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-[#7C3AED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.96}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                className="relative aspect-[4/5] max-h-[68vh] w-full max-w-3xl overflow-hidden rounded-[24px] border border-white/15 sm:aspect-[4/3]"
              >
                <ImageSlot
                  src={activeItem.src}
                  alt={activeItem.alt}
                  placeholderLabel={activeItem.placeholderLabel}
                  hint={`Add your ${activeItem.category.toLowerCase()} image in src/data/site.ts`}
                  variant={activeIndex % 2 === 0 ? 'frame' : 'editorial'}
                  imgClassName="object-contain bg-[#11081E]"
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-[#7C3AED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom caption */}
            <div
              className="mx-auto w-full max-w-3xl text-center"
              onClick={(event) => event.stopPropagation()}
            >
              <h3 className="font-serif text-2xl font-medium italic text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#D9CFEA]">{activeItem.caption}</p>
              <p className="mt-2 font-mono text-[11px] text-[#C084FC]/80">
                Use arrow keys or swipe left/right to browse
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
