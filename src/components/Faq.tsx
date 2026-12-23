import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown} from 'lucide-react';
import {site} from '../data/site';
import {Reveal} from './Reveal';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(site.faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.12] font-bold tracking-[-0.02em] text-[#111111]">
            {site.faq.headingPrimary}{' '}
            <span className="font-serif text-[1.1em] font-medium italic text-[#7C3AED]">
              {site.faq.headingAccent}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-[1.65] text-[#6B6B76]">
            {site.faq.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 divide-y divide-[#E5D5FB] rounded-[28px] border border-[#E5D5FB] bg-[#FAF8FE] px-5 sm:px-8">
          {site.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-semibold leading-snug text-[#111111] transition-colors hover:text-[#7C3AED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] sm:text-base"
                >
                  <span>{item.question}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-[#E5D5FB] bg-white text-[#7C3AED]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-sm leading-[1.7] text-[#6B6B76] sm:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
