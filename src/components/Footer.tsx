import {Facebook, Instagram, Mail, Youtube} from 'lucide-react';
import {site} from '../data/site';

function SocialIcon({name}: {name: 'instagram' | 'facebook' | 'youtube' | 'mail'}) {
  switch (name) {
    case 'instagram':
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case 'facebook':
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" aria-hidden="true" />;
    case 'mail':
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  return (
    <footer className="bg-[#0D0914] pt-14 pb-24 text-[#D9CFEA] sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12 md:items-start">
          {/* Brand & tagline */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C084FC]"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#7C3AED] shadow-[0_0_12px_rgba(124,58,237,0.85)]"
              />
              <span>
                <span className="text-white">{site.brand.prefix}</span>
                <span className="text-[#C084FC]">{site.brand.accent}</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-[1.65] text-[#B6A9CC]">
              {site.brand.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
              Quick Links
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:gap-y-2.5">
              {site.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D9CFEA] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC]">
              Connect
            </p>
            <div className="mt-4 flex items-center gap-3">
              {site.socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target={social.key === 'mail' ? undefined : '_blank'}
                  rel={social.key === 'mail' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E9D5FF] transition-colors hover:border-[#C084FC] hover:bg-[#7C3AED] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                >
                  <SocialIcon name={social.key} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-[#9E92B5] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.brand.copyrightYear} {site.brand.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#9E92B5]">{site.contact.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
