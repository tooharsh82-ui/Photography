import {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
} from 'lucide-react';
import {buildWhatsAppUrl, site} from '../data/site';
import {Reveal} from './Reveal';
import {SectionLabel} from './SectionLabel';

export function Contact() {
  const [occasion, setOccasion] = useState(site.booking.occasions[0]);
  const [name, setName] = useState('');
  const [tentativeDate, setTentativeDate] = useState('');
  const [note, setNote] = useState('');

  const defaultWhatsAppUrl = buildWhatsAppUrl(site.contact.defaultWhatsAppMessage);

  const prefilledWhatsAppUrl = useMemo(() => {
    const lines = [
      `Hello ${site.brand.fullName} Studio,`,
      `I would like to enquire about: ${occasion}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      tentativeDate.trim() ? `Tentative Date: ${tentativeDate.trim()}` : null,
      note.trim() ? `Note: ${note.trim()}` : null,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  }, [occasion, name, tentativeDate, note]);

  return (
    <section
      id="contact"
      className="bg-studio-gradient scroll-mt-16 relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel text={site.booking.sectionLabel} variant="dark" />
          <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white">
            <span className="block">{site.booking.headingPrimary}</span>
            <span className="mt-1 block font-serif text-[1.12em] font-medium italic text-[#C084FC]">
              {site.booking.headingAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#D9CFEA] sm:text-base">
            {site.booking.intro}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left column: Call/WhatsApp card + Hours/Outdoor + Location card */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Call or WhatsApp translucent card */}
            <Reveal delay={0.05}>
              <div className="rounded-[28px] border border-white/16 bg-white/8 p-6 backdrop-blur-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#D9CFEA]">
                    {site.booking.callLabel}
                  </span>
                  <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#C084FC]/45 bg-[#7C3AED]/30 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#F3E8FF]">
                    {site.booking.badge}
                  </span>
                </div>

                <a
                  href={site.contact.telHref}
                  className="mt-5 block text-[clamp(1.65rem,5vw,2.35rem)] font-bold tracking-tight text-white tabular-nums transition-colors hover:text-[#C084FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C084FC]"
                >
                  {site.contact.phoneDisplay}
                </a>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={defaultWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#7C3AED] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_28px_rgba(124,58,237,0.4)] transition-colors hover:bg-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{site.booking.primaryBtn}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={site.contact.telHref}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/25 bg-transparent px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#C084FC] hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                  >
                    <Phone className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                    <span>{site.booking.secondaryBtn}</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Two small info cards */}
            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/14 bg-white/7 p-5 backdrop-blur-sm">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
                    {site.contact.studioHoursLabel}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-white">
                    {site.contact.studioHoursValue}
                  </p>
                </div>

                <div className="rounded-[24px] border border-white/14 bg-white/7 p-5 backdrop-blur-sm">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
                    {site.contact.outdoorLabel}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-white">
                    {site.contact.outdoorValue}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Booking form card on mobile appears right below hours, on desktop let's keep right column for it and put location below */}
          </div>

          {/* Right column: Booking inquiry card */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-[28px] border border-white/16 bg-white/8 p-6 backdrop-blur-sm sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C084FC]" />
                <span>{site.booking.cardEyebrow}</span>
              </div>
              <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                {site.booking.cardTitle}
              </h3>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="booking-occasion"
                    className="mb-2 block text-xs font-medium text-[#D9CFEA]"
                  >
                    Select Occasion
                  </label>
                  <div className="relative">
                    <select
                      id="booking-occasion"
                      value={occasion}
                      onChange={(event) => setOccasion(event.target.value)}
                      className="w-full appearance-none rounded-2xl border border-white/16 bg-[#170A2C]/85 px-4 py-3.5 pr-10 text-sm text-white transition-colors focus:border-[#C084FC] focus:outline-none"
                    >
                      {site.booking.occasions.map((option) => (
                        <option key={option} value={option} className="bg-[#1A1228] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#C084FC]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-2 block text-xs font-medium text-[#D9CFEA]"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="e.g. Rohan Verma"
                      className="w-full rounded-2xl border border-white/16 bg-[#170A2C]/85 px-4 py-3.5 text-sm text-white placeholder:text-[#9D8EB4] transition-colors focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-2 block text-xs font-medium text-[#D9CFEA]"
                    >
                      Tentative Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={tentativeDate}
                      onChange={(event) => setTentativeDate(event.target.value)}
                      className="w-full rounded-2xl border border-white/16 bg-[#170A2C]/85 px-4 py-3.5 text-sm text-white [color-scheme:dark] transition-colors focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-note"
                    className="mb-2 block text-xs font-medium text-[#D9CFEA]"
                  >
                    Short Note
                  </label>
                  <textarea
                    id="booking-note"
                    rows={3}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Share your venue, number of days, or questions..."
                    className="w-full resize-none rounded-2xl border border-white/16 bg-[#170A2C]/85 px-4 py-3.5 text-sm text-white placeholder:text-[#9D8EB4] transition-colors focus:border-[#C084FC] focus:outline-none"
                  />
                </div>

                <a
                  href={prefilledWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#7C3AED] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_28px_rgba(124,58,237,0.4)] transition-colors hover:bg-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{site.booking.submitBtn}</span>
                </a>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Studio Location card with CSS/SVG decorative map illustration */}
        <Reveal delay={0.14} className="mt-8">
          <div className="rounded-[28px] border border-white/16 bg-white/8 p-6 backdrop-blur-sm sm:p-8 lg:p-10">
            <SectionLabel text={site.booking.locationLabel} variant="dark" withDot />
            <h3 className="mt-3 text-[clamp(1.85rem,4vw,2.65rem)] leading-[1.1] font-bold tracking-[-0.02em] text-white">
              {site.booking.locationHeadingPrimary}{' '}
              <span className="font-serif text-[1.1em] font-medium italic text-[#C084FC]">
                {site.booking.locationHeadingAccent}
              </span>
            </h3>

            <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Address details */}
              <div className="flex flex-col justify-between rounded-[24px] border border-white/14 bg-[#170A2C]/75 p-6 lg:col-span-6">
                <div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-[0_0_24px_rgba(124,58,237,0.5)]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{site.contact.addressTitle}</h4>
                      <p className="mt-1.5 text-sm leading-[1.65] text-[#D9CFEA]">
                        {site.contact.addressFull}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-sm text-[#D9CFEA]">
                    <p>{site.contact.landmark}</p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0 text-[#C084FC]" aria-hidden="true" />
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#C084FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                      >
                        Email: {site.contact.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/12 pt-5">
                  <a
                    href={site.contact.directionsUrl}
                    className="inline-flex items-center gap-2 font-semibold text-sm text-white transition-colors hover:text-[#C084FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                  >
                    <span>{site.booking.directionsLabel}</span>
                    <Navigation className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Decorative CSS/SVG Map Illustration (no real map embed) */}
              <div
                id="studio-map"
                aria-label={`Decorative map illustration of ${site.booking.mapLabels.city}`}
                className="relative min-h-[250px] overflow-hidden rounded-[24px] border border-white/15 bg-[#1B0D34] lg:col-span-6"
              >
                {/* Abstract road grid & city blocks built purely in SVG */}
                <svg
                  viewBox="0 0 600 320"
                  fill="none"
                  className="h-full w-full object-cover"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="600" height="320" fill="#1E0E3B" />

                  {/* Subtle park/plaza shapes */}
                  <rect x="42" y="34" width="130" height="82" rx="18" fill="#2A1550" />
                  <rect x="420" y="185" width="142" height="96" rx="20" fill="#2A1550" />
                  <circle cx="475" cy="78" r="46" fill="#2E1856" />

                  {/* Minor grid lines */}
                  <path
                    d="M0 90 H600 M0 230 H600 M140 0 V320 M300 0 V320 M460 0 V320"
                    stroke="rgba(192,132,252,0.14)"
                    strokeWidth="2"
                  />

                  {/* Diagonal arterial road */}
                  <path
                    d="M-20 270 C140 220, 210 155, 310 148 C410 142, 505 88, 620 42"
                    stroke="#3C1E72"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-20 270 C140 220, 210 155, 310 148 C410 142, 505 88, 620 42"
                    stroke="rgba(217,207,234,0.28)"
                    strokeWidth="2"
                    strokeDasharray="8 8"
                  />

                  {/* Cross road */}
                  <path
                    d="M110 -10 L355 340"
                    stroke="#341964"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M110 -10 L355 340"
                    stroke="rgba(217,207,234,0.18)"
                    strokeWidth="1.5"
                    strokeDasharray="6 7"
                  />

                  {/* Concentric pulse ring around studio pin */}
                  <circle cx="308" cy="146" r="42" fill="rgba(124,58,237,0.16)" />
                  <circle cx="308" cy="146" r="24" fill="rgba(124,58,237,0.26)" stroke="rgba(192,132,252,0.55)" strokeWidth="1.2" />

                  {/* Landmark marker dot */}
                  <circle cx="195" cy="112" r="6" fill="#C084FC" fillOpacity="0.65" />
                  <circle cx="195" cy="112" r="11" stroke="#C084FC" strokeOpacity="0.3" strokeWidth="1.2" />
                </svg>

                {/* Street label */}
                <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/15 bg-[#120724]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#EADCF8] backdrop-blur-xs">
                  {site.booking.mapLabels.street}
                </span>

                {/* Clock Tower landmark label */}
                <span className="pointer-events-none absolute top-[24%] left-[18%] rounded-md bg-[#120724]/75 px-2.5 py-1 font-mono text-[10px] text-[#D9CFEA] backdrop-blur-xs">
                  {site.booking.mapLabels.landmark}
                </span>

                {/* Center Studio Pin */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-3/4 flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#7C3AED] text-white shadow-[0_8px_24px_rgba(124,58,237,0.75)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-2 whitespace-nowrap rounded-full bg-[#11081E]/90 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-white shadow-md">
                    {site.booking.mapLabels.pinLabel}
                  </span>
                </div>

                {/* Bottom city pill */}
                <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#120724]/88 px-3.5 py-1.5 backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-[#C084FC]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-white">
                    {site.booking.mapLabels.city} 800000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
