import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BUSINESS } from '../data/business';

export function FindUsPage() {
  const [copied, setCopied] = useState(false);

  usePageMeta(
    'Find Us | Elegance Salon, Gudimalkapur, Hyderabad',
    'Directions and map for Elegance Salon at Amba Theatre Road, Opposite Anusha Hospital, HUDA Colony, Gudimalkapur, Hyderabad 500006.',
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.address.full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Header */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
            Location &amp; Directions
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
            Find Elegance Salon
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B0A4]">
            Conveniently situated in HUDA Colony, Gudimalkapur, on Amba Theatre Road directly
            opposite Anusha Hospital.
          </p>
        </div>
      </section>

      {/* Split Map & Location Info */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Location Details Panel */}
          <div className="flex flex-col justify-between space-y-8 border border-[#F5F1E9]/12 bg-[#151515] p-8 sm:p-10 lg:col-span-5">
            <div className="space-y-7">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                  <span>Full Address</span>
                </p>
                <p className="mt-3 font-serif text-2xl leading-snug text-[#F5F1E9]">
                  {BUSINESS.address.line1}
                  <br />
                  {BUSINESS.address.line2}
                  <br />
                  {BUSINESS.address.cityLine}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-4 inline-flex items-center gap-2 border border-[#F5F1E9]/20 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase transition-colors hover:border-[#B58A56] hover:text-[#C5A16E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C5A16E]" strokeWidth={1.8} />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-[#F5F1E9]/10 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  Key Landmarks
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8B0A4]">
                  Amba Theatre Road · Opposite Anusha Hospital · HUDA Colony, Gudimalkapur,
                  Hyderabad 500006
                </p>
              </div>

              <div className="border-t border-[#F5F1E9]/10 pt-6">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  <Clock className="h-4 w-4" strokeWidth={1.6} />
                  <span>Opening Hours</span>
                </p>
                <p className="mt-2 font-serif text-2xl text-[#F5F1E9]">{BUSINESS.hoursNotice}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8B0A4]">
                  {BUSINESS.hoursDisclaimer}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#F5F1E9]/10 pt-6">
              <a
                href={BUSINESS.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#B58A56] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.8} />
                <span>Get Directions</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#F5F1E9]/20 px-4 py-3 text-xs font-semibold tracking-[0.1em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#F5F1E9]/20 px-4 py-3 text-xs font-semibold tracking-[0.1em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.7} />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Google Maps Embed */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative min-h-[420px] flex-1 overflow-hidden border border-[#F5F1E9]/15 bg-[#151515]">
              <iframe
                title="Elegance Salon location map on Google Maps"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full border-0 grayscale-[35%] contrast-[1.05]"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8D8579]">
              <p>Map centred on Amba Theatre Road, Opposite Anusha Hospital, Gudimalkapur.</p>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#C5A16E] hover:text-[#F5F1E9]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
