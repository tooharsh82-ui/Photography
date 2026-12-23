import {MessageSquare} from 'lucide-react';
import {buildWhatsAppUrl, site} from '../data/site';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(site.contact.defaultWhatsAppMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#111111] px-4 py-3 text-white shadow-[0_12px_32px_rgba(17,8,30,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C084FC]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] sm:right-6 sm:bottom-6"
    >
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#7C3AED] shadow-[0_0_10px_rgba(124,58,237,0.9)]"
      />
      <MessageSquare className="h-4 w-4 text-white" aria-hidden="true" />
      <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.12em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
