import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS } from '../data/business';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Our Gallery' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/contact', label: 'Contact' },
  { to: '/find-us', label: 'Find Us' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F5F1E9]/10 bg-[#0C0C0C]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-4">
              <BrandLogo size="lg" />
              <div>
                <p className="font-serif text-2xl font-medium tracking-[0.03em] text-[#F5F1E9]">
                  {BUSINESS.name}
                </p>
                <p className="mt-0.5 text-xs tracking-[0.12em] text-[#C5A16E]">
                  {BUSINESS.tagline}
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#B8B0A4]">
              A modern men&apos;s grooming destination in Gudimalkapur, Hyderabad, focused on crisp
              haircuts, precision fades, beard styling and attentive personal care.
            </p>

            <div className="mt-6 flex items-center gap-4 text-xs text-[#B8B0A4]">
              <span className="tabular-nums text-[#F5F1E9]">
                {BUSINESS.googleRating}/5 Google
              </span>
              <span aria-hidden="true" className="text-[#8D8579]">
                ·
              </span>
              <span className="tabular-nums">{BUSINESS.googleReviewCount} reviews</span>
              <span aria-hidden="true" className="text-[#8D8579]">
                ·
              </span>
              <span>{BUSINESS.hoursNotice}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#C5A16E] uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#B8B0A4] transition-colors duration-200 hover:text-[#F5F1E9]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#C5A16E] uppercase">
              Visit &amp; Connect
            </h3>

            <div className="mt-5 space-y-4 text-sm text-[#B8B0A4]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58A56]" strokeWidth={1.6} />
                <p className="leading-relaxed">{BUSINESS.address.full}</p>
              </div>

              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-3 tabular-nums transition-colors duration-200 hover:text-[#F5F1E9]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#B58A56]" strokeWidth={1.6} />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-[#F5F1E9]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#B58A56]" strokeWidth={1.6} />
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8D8579]" strokeWidth={1.6} />
              </a>

              <div>
                <a
                  href={BUSINESS.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-[#F5F1E9]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#B58A56]" strokeWidth={1.6} />
                  <span>{BUSINESS.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8D8579]" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Private Concept Note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#F5F1E9]/10 pt-8 text-xs text-[#8D8579] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS.name}, Hyderabad. All rights reserved.
          </p>
          <p className="text-[#8D8579]">
            Independent private design preview — not officially commissioned or endorsed.
          </p>
        </div>
      </div>
    </footer>
  );
}
