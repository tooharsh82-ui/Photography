import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {buildWhatsAppUrl, site} from '../data/site';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1A1228]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand wordmark: PHOTO (white) + GRAPHER (lavender) as one word */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 text-[13px] font-bold uppercase tracking-[0.2em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C084FC] sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#7C3AED] shadow-[0_0_12px_2px_rgba(124,58,237,0.85)]"
          />
          <span>
            <span className="text-white">{site.brand.prefix}</span>
            <span className="text-[#C084FC]">{site.brand.accent}</span>
          </span>
        </a>

        {/* Desktop inline links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {site.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.04em] text-[#D9CFEA] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C084FC]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger button inside rounded square with thin border */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white transition-colors hover:border-[#C084FC]/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated mobile drawer menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-x-0 top-[68px] bottom-0 z-30 bg-[#11081E]/75 backdrop-blur-xs md:hidden"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{opacity: 0, y: -12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -12}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="relative z-40 border-b border-white/10 bg-[#1A1228] px-5 pt-3 pb-7 shadow-2xl md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col divide-y divide-white/10">
                {site.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between py-4 text-base font-medium text-white transition-colors hover:text-[#C084FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <a
                href={buildWhatsAppUrl(site.contact.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
