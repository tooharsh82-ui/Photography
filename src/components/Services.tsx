import {BookOpen, Camera, Film, Heart, Sparkles, User} from 'lucide-react';
import {site, type ServiceItem} from '../data/site';
import {Reveal} from './Reveal';
import {SectionLabel} from './SectionLabel';

function ServiceIcon({icon}: {icon: ServiceItem['icon']}) {
  switch (icon) {
    case 'camera':
      return <Camera className="h-5 w-5" aria-hidden="true" />;
    case 'heart':
      return <Heart className="h-5 w-5" aria-hidden="true" />;
    case 'film':
      return <Film className="h-5 w-5" aria-hidden="true" />;
    case 'user':
      return <User className="h-5 w-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-[#E5D5FB] bg-[#F5EEFD] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel text={site.services.label} />
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#111111]">
            {site.services.headingPrimary}{' '}
            <span className="font-serif text-[1.1em] font-medium italic text-[#7C3AED]">
              {site.services.headingAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#6B6B76] sm:text-base">
            {site.services.intro}
          </p>
        </Reveal>

        {/* Six service cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.items.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-[24px] border border-[#E5D5FB] bg-white p-6 transition-colors hover:border-[#C084FC] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE6FD] text-[#7C3AED]">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#7C3AED]/75 tabular-nums">
                    {service.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#111111]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#6B6B76]">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 4-step process */}
        <Reveal delay={0.12} className="mt-16">
          <div className="rounded-[28px] border border-[#E5D5FB] bg-white p-7 sm:p-9 lg:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-2xl font-bold tracking-tight text-[#111111]">
                {site.services.processHeading}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C3AED]">
                4 Simple Steps
              </p>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {site.services.processSteps.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-[#E5D5FB] pt-5"
                >
                  <span className="font-mono text-xs font-medium text-[#7C3AED] tabular-nums">
                    {step.number}
                  </span>
                  <h4 className="mt-2 text-lg font-bold tracking-tight text-[#111111]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.6] text-[#6B6B76]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
