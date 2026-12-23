import {motion} from 'motion/react';
import {ArrowUpRight, Award, Star} from 'lucide-react';
import {buildWhatsAppUrl, site} from '../data/site';
import {ImageSlot} from './ImageSlot';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(site.contact.defaultWhatsAppMessage);

  return (
    <section
      id="top"
      className="bg-studio-gradient relative overflow-hidden pt-10 pb-16 text-white sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: copy, price card, CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/6 px-4 py-2 backdrop-blur-xs"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#C084FC]"
              />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#EADCF8] sm:text-[11px]">
                {site.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 text-[clamp(2.45rem,6vw,4.35rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white"
            >
              <span className="block">{site.hero.headlineTop}</span>
              <span className="mt-1 block font-serif text-[1.12em] font-medium italic tracking-[-0.01em] text-[#C084FC]">
                {site.hero.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#D9CFEA] sm:text-base"
            >
              {site.hero.description}
            </motion.p>

            {/* Translucent package card */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 rounded-[24px] border border-white/16 bg-white/8 p-5 backdrop-blur-sm sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C084FC]/35 bg-[#7C3AED]/30 text-[#E9D5FF]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="text-[15px] font-semibold leading-snug text-white sm:text-base">
                      {site.hero.packageTitle}
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-[#D8B4FE]">
                      <Star className="h-3 w-3 fill-[#C084FC] text-[#C084FC]" aria-hidden="true" />
                      {site.hero.ratingLabel.replace('★ ', '')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#D9CFEA] sm:text-sm">
                    {site.hero.packageDescription}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#7C3AED] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_rgba(124,58,237,0.4)] transition-all hover:bg-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <span>{site.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/30 bg-transparent px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#C084FC] hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                {site.hero.secondaryCta}
              </a>
            </motion.div>

            {/* Divider & 3 stats */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.55, delay: 0.3}}
              className="mt-10 border-t border-white/15 pt-7"
            >
              <dl className="grid grid-cols-3 gap-4 sm:gap-8">
                {site.hero.stats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#C084FC] sm:text-[11px]">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 text-lg font-bold tracking-tight text-white tabular-nums sm:text-xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Right column: tall portrait image slot + overlapping inset image */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md pb-8 lg:max-w-none lg:pr-4">
              {/* Tall rounded portrait slot */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/16 shadow-[0_24px_60px_rgba(12,4,26,0.55)] sm:rounded-[32px]">
                <ImageSlot
                  src={site.hero.mainImage.src}
                  alt={site.hero.mainImage.alt}
                  placeholderLabel={site.hero.mainImage.placeholderLabel}
                  hint="public/images/"
                />
                {/* Bottom scrim for crisp monospace caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120626]/85 via-[#120626]/35 to-transparent"
                />
                <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5EEFF]/90">
                  {site.hero.insetImage.caption}
                </span>
              </div>

              {/* Smaller overlapping inset image slot bottom-right */}
              <div className="absolute right-0 bottom-0 w-[44%] max-w-[195px] overflow-hidden rounded-[20px] border-2 border-[#2B105A] shadow-[0_18px_40px_rgba(10,3,22,0.65)] sm:rounded-[24px]">
                <div className="aspect-[4/3] w-full">
                  <ImageSlot
                    src={site.hero.insetImage.src}
                    alt={site.hero.insetImage.alt}
                    placeholderLabel={site.hero.insetImage.placeholderLabel}
                    compact
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
