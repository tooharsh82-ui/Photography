import {Quote} from 'lucide-react';
import {site} from '../data/site';
import {Reveal} from './Reveal';

export function ClientWords() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white pt-20 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#111111]">
            {site.reviews.headingPrimary}{' '}
            <span className="font-serif text-[1.1em] font-medium italic text-[#7C3AED]">
              {site.reviews.headingAccent}
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[#6B6B76]">
            {site.reviews.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {site.reviews.slots.map((slot, index) => (
            <Reveal key={slot.id} delay={index * 0.06}>
              <figure className="flex h-full min-h-[210px] flex-col justify-between rounded-[24px] border border-dashed border-[#D8C2F8] bg-[#FAF8FE] p-6 sm:p-7">
                <div>
                  <Quote className="h-6 w-6 text-[#C084FC]" aria-hidden="true" />
                  <blockquote className="mt-4 font-serif text-xl leading-[1.4] italic text-[#4B4657]">
                    {slot.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#E5D5FB] pt-4 font-mono text-xs tracking-[0.04em] text-[#6B6B76]">
                  {slot.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
