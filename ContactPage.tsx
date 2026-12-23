import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BUSINESS } from '../data/business';
import { Reveal } from '../components/Reveal';

const ACTIONS = [
  {
    label: 'Call Now',
    sublabel: BUSINESS.phoneDisplay,
    href: BUSINESS.phoneHref,
    external: false,
    icon: Phone,
    primary: true,
  },
  {
    label: 'WhatsApp Us',
    sublabel: 'Direct message enquiry',
    href: BUSINESS.whatsappHref,
    external: true,
    icon: MessageCircle,
    primary: false,
  },
  {
    label: 'View Instagram',
    sublabel: `${BUSINESS.instagramHandle} · ${BUSINESS.instagramFollowers}`,
    href: BUSINESS.instagramHref,
    external: true,
    icon: Instagram,
    primary: false,
  },
  {
    label: 'Get Directions',
    sublabel: 'Open route in Google Maps',
    href: BUSINESS.googleDirectionsUrl,
    external: true,
    icon: Navigation,
    primary: false,
  },
];

export function ContactPage() {
  usePageMeta(
    'Contact | Elegance Salon, Hyderabad',
    'Call, WhatsApp, follow on Instagram or get directions to Elegance Salon in HUDA Colony, Gudimalkapur, Hyderabad.',
  );

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Header */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
            Contact Elegance Salon
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
            Get in Touch
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
            Call directly, message on WhatsApp or visit us in Gudimalkapur, Hyderabad to confirm
            pricing and availability.
          </p>
        </div>
      </section>

      {/* Primary Action Tiles */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {ACTIONS.map((action, idx) => {
              const Icon = action.icon;
              return (
                <Reveal key={action.label} delayMs={idx * 60}>
                  <a
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    className={`group flex h-full flex-col justify-between border p-8 transition-colors duration-200 sm:p-10 ${
                      action.primary
                        ? 'border-[#B58A56] bg-[#B58A56] text-[#0C0C0C] hover:border-[#C5A16E] hover:bg-[#C5A16E]'
                        : 'border-[#F5F1E9]/15 bg-[#151515] text-[#F5F1E9] hover:border-[#B58A56]/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <Icon
                        className={`h-6 w-6 ${action.primary ? 'text-[#0C0C0C]' : 'text-[#C5A16E]'}`}
                        strokeWidth={1.6}
                      />
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          action.primary ? 'text-[#0C0C0C]' : 'text-[#B8B0A4] group-hover:text-[#C5A16E]'
                        }`}
                        strokeWidth={1.6}
                      />
                    </div>

                    <div className="mt-10">
                      <h2 className="font-serif text-3xl font-medium tracking-[0.02em] uppercase sm:text-4xl">
                        {action.label}
                      </h2>
                      <p
                        className={`mt-2 text-sm tabular-nums ${
                          action.primary ? 'text-[#0C0C0C]/80' : 'text-[#B8B0A4]'
                        }`}
                      >
                        {action.sublabel}
                      </p>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Complete Business Information */}
          <div className="mt-16 grid gap-10 border-t border-[#F5F1E9]/12 pt-14 md:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                <MapPin className="h-4 w-4" strokeWidth={1.6} />
                <span>Address</span>
              </p>
              <p className="mt-4 font-serif text-2xl font-medium text-[#F5F1E9]">
                {BUSINESS.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B0A4]">
                {BUSINESS.address.line1}
                <br />
                {BUSINESS.address.line2}
                <br />
                {BUSINESS.address.cityLine}
              </p>
              <Link
                to="/find-us"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#C5A16E] uppercase hover:text-[#F5F1E9]"
              >
                <span>Open Map Page</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </Link>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                <Phone className="h-4 w-4" strokeWidth={1.6} />
                <span>Phone &amp; Social</span>
              </p>
              <div className="mt-4 space-y-3 text-sm text-[#B8B0A4]">
                <p>
                  Phone:{' '}
                  <a
                    href={BUSINESS.phoneHref}
                    className="tabular-nums text-[#F5F1E9] hover:text-[#C5A16E]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p>
                  WhatsApp:{' '}
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-[#F5F1E9] hover:text-[#C5A16E]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p>
                  Instagram:{' '}
                  <a
                    href={BUSINESS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F1E9] hover:text-[#C5A16E]"
                  >
                    {BUSINESS.instagramHandle}
                  </a>
                </p>
                <p className="pt-1 text-xs text-[#8D8579]">
                  {BUSINESS.googleRating}/5 Google Rating · {BUSINESS.googleReviewCount} reviews
                </p>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                <Clock className="h-4 w-4" strokeWidth={1.6} />
                <span>Opening Information</span>
              </p>
              <p className="mt-4 font-serif text-2xl font-medium text-[#F5F1E9]">
                {BUSINESS.hoursNotice}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B0A4]">
                {BUSINESS.hoursDisclaimer}
              </p>
              <Link
                to="/appointments"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#C5A16E] uppercase hover:text-[#F5F1E9]"
              >
                <span>Appointment Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
