import {Award, Eye, Sparkles} from 'lucide-react';
import {site, type PillarItem} from '../data/site';
import {ImageSlot} from './ImageSlot';
import {Reveal} from './Reveal';
import {SectionLabel} from './SectionLabel';

function PillarIcon({icon}: {icon: PillarItem['icon']}) {
  if (icon === 'sparkles') return <Sparkles className="h-5 w-5" aria-hidden="true" />;
  if (icon === 'eye') return <Eye className="h-5 w-5" aria-hidden="true" />;
  return <Award className="h-5 w-5" aria-hidden="true" />;
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel text={site.about.label} />
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#111111]">
            {site.about.headingPrimary}{' '}
            <span className="font-serif text-[1.1em] font-medium italic text-[#7C3AED]">
              {site.about.headingAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#6B6B76] sm:text-base">
            {site.about.intro}
          </p>
        </Reveal>

        {/* Three soft cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {site.about.pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.06}>
              <article className="h-full rounded-[24px] border border-[#E5D5FB] bg-[#FAF8FE] p-6 transition-colors hover:border-[#C084FC]/80 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE6FD] text-[#7C3AED]">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#6B6B76]">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Promise black card + large portrait image slot */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-[#111111] p-7 text-white sm:p-9">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{site.about.promiseLabel}</span>
                </div>
                <blockquote className="mt-6 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.22] font-normal italic text-white">
                  “{site.about.promiseQuote}”
                </blockquote>
              </div>
              <p className="mt-8 border-t border-white/12 pt-5 font-mono text-[11px] tracking-[0.08em] text-[#D9CFEA]/80">
                — {site.brand.fullName}, {site.hero.stats[1].value}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.14}>
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[28px] sm:min-h-[400px]">
              <ImageSlot
                src={site.about.image.src}
                alt={site.about.image.alt}
                placeholderLabel={site.about.image.placeholderLabel}
                variant="editorial"
              />
              {/* Bottom gradient overlay with title */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#11081E]/90 via-[#11081E]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
                  {site.about.image.overlayEyebrow}
                </p>
                <p className="mt-1 font-serif text-2xl font-medium italic text-white sm:text-3xl">
                  {site.about.image.overlayTitle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
