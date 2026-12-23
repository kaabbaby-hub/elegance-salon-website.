import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram, MessageCircle, Star } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BUSINESS, MEDIA_ASSETS } from '../data/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { GALLERY_ITEMS } from '../data/gallery';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { Lightbox } from '../components/Lightbox';

const REASONS = [
  {
    index: '01',
    title: 'Attention to Detail',
    body: 'Every fade blend, hairline, beard contour and finish is completed unhurriedly with precision.',
  },
  {
    index: '02',
    title: 'Modern Haircut Styles',
    body: 'Classic scissor craft alongside crisp fades, textured crops and tailored contemporary cuts.',
  },
  {
    index: '03',
    title: 'Complete Grooming Menu',
    body: 'Haircuts, straight-razor shaves, beard care, colour, scalp treatments and groom packages under one roof.',
  },
  {
    index: '04',
    title: 'Evening Accessibility',
    body: 'Listed as open until 11 PM in Gudimalkapur so you can groom after work. Confirm availability ahead of your visit.',
  },
];

const HOME_GALLERY_PREVIEW = GALLERY_ITEMS.slice(0, 5);

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta(
    "Elegance Salon | Men's Grooming in Gudimalkapur, Hyderabad",
    "Fresh Cuts. Sharp Looks. Experience modern men's haircuts, fades, beard styling and grooming at Elegance Salon, Hyderabad. Rated 4.9/5 from 195 Google reviews.",
  );

  return (
    <div className="bg-[#0C0C0C]">
      {/* 1. Full-Bleed Cinematic Hero */}
      <section className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#0C0C0C]">
        <div className="absolute inset-0">
          <MediaFrame
            src={MEDIA_ASSETS.heroBarber}
            alt="Barber delivering a precision haircut inside Elegance Salon editorial concept"
            className="h-full w-full"
            imgClassName="object-cover object-center"
            eager
          />
          {/* Measured dark scrim ensuring WCAG AA+ legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/55 to-[#0C0C0C]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C]/85 via-[#0C0C0C]/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pt-32 pb-12 sm:px-8 lg:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              Gudimalkapur, Hyderabad
            </p>
            <h1 className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.03] font-medium tracking-[0.01em] text-[#F5F1E9]">
              FRESH CUTS.
              <br />
              SHARP LOOKS.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F1E9]/85 sm:text-lg">
              {BUSINESS.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/appointments"
                className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-[#B58A56] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors duration-200 hover:bg-[#C5A16E]"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
              <Link
                to="/services"
                className="inline-flex shrink-0 items-center justify-center border border-[#F5F1E9]/35 bg-[#0C0C0C]/35 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F1E9] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#C5A16E] hover:text-[#C5A16E]"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Quiet factual metrics row below headline */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#F5F1E9]/15 pt-7 md:grid-cols-4">
            <div>
              <p className="font-serif text-2xl font-medium tabular-nums text-[#F5F1E9] sm:text-3xl">
                {BUSINESS.googleRating}/5
              </p>
              <p className="mt-1 text-xs tracking-[0.06em] text-[#B8B0A4]">
                Google Rating · {BUSINESS.googleReviewCount} reviews
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium tabular-nums text-[#F5F1E9] sm:text-3xl">
                {BUSINESS.instagramFollowers}
              </p>
              <p className="mt-1 text-xs tracking-[0.06em] text-[#B8B0A4]">
                Followers on Instagram
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#F5F1E9] sm:text-3xl">11 PM</p>
              <p className="mt-1 text-xs tracking-[0.06em] text-[#B8B0A4]">
                Open Until · Confirm slot
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium tabular-nums text-[#F5F1E9] sm:text-3xl">
                33+
              </p>
              <p className="mt-1 text-xs tracking-[0.06em] text-[#B8B0A4]">
                Hair, Beard &amp; Grooming Services
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction Split */}
      <section className="bg-[#151515] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              Elegance Salon
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#F5F1E9]">
              A Refined Standard of Men&apos;s Grooming in Hyderabad
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
              Located on Amba Theatre Road opposite Anusha Hospital in HUDA Colony, Gudimalkapur,
              Elegance Salon brings together sharp barbering technique, clean lines and attentive
              personal grooming in a welcoming space.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
              Whether you come in for a classic scissor cut, a skin fade, a hot towel straight-razor
              shave or complete groom preparation, every service is handled with calm focus and
              consistency.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 border-b border-[#B58A56] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
              >
                <span>About Elegance Salon</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                />
              </Link>
              <Link
                to="/find-us"
                className="text-xs font-semibold tracking-[0.14em] text-[#B8B0A4] uppercase transition-colors hover:text-[#F5F1E9]"
              >
                View Location
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6">
            <MediaFrame
              src={MEDIA_ASSETS.groomingTools}
              alt="Precision barbering shears, brush, folded warm ivory towel and brass razor on dark slate"
              className="aspect-[4/3] h-full w-full lg:min-h-[420px]"
            />
          </Reveal>
        </div>
      </section>

      {/* 3. Selected Services Showcase */}
      <section className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F5F1E9]/12 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Service Menu
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#F5F1E9]">
                Crafted Grooming Disciplines
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-[#B8B0A4]">
                Contact us for pricing and availability across all hair, beard and grooming
                services.
              </p>
              <Link
                to="/services"
                className="group mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase transition-colors hover:text-[#F5F1E9]"
              >
                <span>View Full Catalogue</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delayMs={idx * 70}>
                <Link
                  to={`/services#${category.id}`}
                  className="group flex h-full flex-col border border-[#F5F1E9]/10 bg-[#151515] transition-colors duration-300 hover:border-[#B58A56]/60"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <MediaFrame
                      src={category.image}
                      alt={category.imageAlt}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl font-medium text-[#F5F1E9] sm:text-[26px]">
                        <span className="mr-3 font-sans text-xs font-medium tabular-nums tracking-[0.12em] text-[#C5A16E]">
                          {category.index}.
                        </span>
                        {category.title}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#B8B0A4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A16E]"
                        strokeWidth={1.6}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                      {category.summary}
                    </p>
                    <p className="mt-5 border-t border-[#F5F1E9]/10 pt-4 text-xs leading-relaxed text-[#8D8579]">
                      {category.services
                        .slice(0, 4)
                        .map((s) => s.name)
                        .join(' · ')}
                      {category.services.length > 4
                        ? ` · +${category.services.length - 4} more`
                        : ''}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Elegance Salon */}
      <section className="border-y border-[#F5F1E9]/10 bg-[#151515] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              Why Elegance Salon
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-medium text-[#F5F1E9]">
              Focused on Consistency, Comfort and Clean Detail
            </h2>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason, idx) => (
              <Reveal key={reason.index} delayMs={idx * 60}>
                <div className="border-t border-[#B58A56]/40 pt-6">
                  <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.14em] text-[#C5A16E]">
                    {reason.index}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#F5F1E9]">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">{reason.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Gallery Preview */}
      <section className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Visual Preview
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#F5F1E9]">
                Haircuts, Fades &amp; Grooming Craft
              </h2>
            </div>
            <Link
              to="/gallery"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-[#B58A56] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_GALLERY_PREVIEW.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#151515] text-left focus-visible:ring-2 focus-visible:ring-[#C5A16E] ${
                  idx === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                } ${idx === 1 ? 'lg:row-span-1' : ''}`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName={`${item.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/85 via-[#0C0C0C]/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#C5A16E] uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#F5F1E9]">
                      {item.title}
                    </h3>
                  </div>
                </MediaFrame>
              </button>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#8D8579]">
            Preview photography shown here is illustrative placeholder imagery until Elegance
            Salon&apos;s verified photographs are supplied.
          </p>
        </div>
      </section>

      {/* 6. Google Rating & Instagram Proof Section */}
      <section className="border-t border-[#F5F1E9]/10 bg-[#151515] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16">
          {/* Google Rating */}
          <Reveal className="flex flex-col justify-between border border-[#F5F1E9]/12 bg-[#0C0C0C] p-8 sm:p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Google Rating
              </p>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-serif text-6xl font-medium tabular-nums text-[#F5F1E9] sm:text-7xl">
                  {BUSINESS.googleRating}
                </span>
                <div>
                  <span className="block font-sans text-lg tabular-nums text-[#B8B0A4]">
                    out of 5
                  </span>
                  <div className="mt-1 flex items-center gap-1" aria-label="4.9 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C5A16E] text-[#C5A16E]"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#B8B0A4]">
                Rated <span className="tabular-nums text-[#F5F1E9]">4.9/5</span> across{' '}
                <span className="tabular-nums text-[#F5F1E9]">{BUSINESS.googleReviewCount}</span>{' '}
                Google reviews from clients visiting Elegance Salon in Gudimalkapur, Hyderabad.
              </p>
            </div>

            <div className="mt-8 border-t border-[#F5F1E9]/10 pt-5">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase transition-colors hover:text-[#F5F1E9]"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </Reveal>

          {/* Instagram Community */}
          <Reveal delayMs={100} className="flex flex-col justify-between border border-[#F5F1E9]/12 bg-[#0C0C0C] p-8 sm:p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Instagram
              </p>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-3xl font-medium text-[#F5F1E9] sm:text-4xl">
                  {BUSINESS.instagramHandle}
                </h3>
                <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-[#C5A16E]">
                  {BUSINESS.instagramFollowers}
                </span>
              </div>
              <p className="mt-5 font-serif text-xl text-[#F5F1E9]/90 italic">
                &ldquo;{BUSINESS.instagramBio}&rdquo;
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                Follow along on Instagram to explore recent cuts, fades and grooming updates
                directly from Elegance Salon.
              </p>
            </div>

            <div className="mt-8 border-t border-[#F5F1E9]/10 pt-5">
              <a
                href={BUSINESS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase transition-colors hover:text-[#F5F1E9]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
                <span>Follow @elegancesalon.hyd</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Strong Final Appointment CTA */}
      <section className="relative overflow-hidden bg-[#0C0C0C] py-24 lg:py-32">
        <div className="absolute inset-0">
          <MediaFrame
            src={MEDIA_ASSETS.salonInterior}
            alt="Calm modern men's salon interior with brass mirrors"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-[#0C0C0C]/78" />
        </div>

        <div className="relative z-10 mx-auto max-w-[920px] px-6 text-center sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
            Appointments &amp; Enquiries
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.08] font-medium text-[#F5F1E9]">
            Ready for Your Next Sharp Cut?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F5F1E9]/80">
            Send an appointment enquiry or reach out directly on WhatsApp to confirm pricing and
            current slot availability.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/appointments"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-[#B58A56] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors duration-200 hover:bg-[#C5A16E]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 border border-[#F5F1E9]/35 bg-[#0C0C0C]/50 px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#F5F1E9] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#C5A16E] hover:text-[#C5A16E]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      <Lightbox
        items={HOME_GALLERY_PREVIEW}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
