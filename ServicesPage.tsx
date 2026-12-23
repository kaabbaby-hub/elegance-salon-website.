import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SERVICE_CATEGORIES } from '../data/services';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  usePageMeta(
    'Services | Elegance Salon, Hyderabad',
    "Browse all haircuts, fades, beard trimming, shaves, hair colour, scalp treatments and additional men's grooming services at Elegance Salon, Hyderabad.",
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SERVICE_CATEGORIES.filter((cat) =>
      selectedCategory === 'all' ? true : cat.id === selectedCategory,
    )
      .map((cat) => ({
        ...cat,
        services: query
          ? cat.services.filter(
              (s) =>
                s.name.toLowerCase().includes(query) ||
                s.description.toLowerCase().includes(query) ||
                cat.title.toLowerCase().includes(query),
            )
          : cat.services,
      }))
      .filter((cat) => cat.services.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalShown = filteredCategories.reduce((sum, cat) => sum + cat.services.length, 0);

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Header */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Service Catalogue
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
                Grooming Services
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
                Every haircut, shave, treatment and finishing service offered at Elegance Salon,
                organised clearly for effortless browsing.
              </p>
            </div>

            <div className="border border-[#B58A56]/35 bg-[#0C0C0C] px-6 py-5 sm:max-w-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                Pricing &amp; Availability
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F1E9]/90">
                Contact us for pricing and availability on individual services or groom packages.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Elegance Salon, I would like to enquire about service pricing and availability.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#C5A16E] uppercase hover:text-[#F5F1E9]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Filter Tabs & Search */}
          <div className="mt-12 flex flex-col gap-5 border-t border-[#F5F1E9]/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter service categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                  selectedCategory === 'all'
                    ? 'border-[#B58A56] bg-[#B58A56] text-[#0C0C0C]'
                    : 'border-[#F5F1E9]/15 bg-transparent text-[#B8B0A4] hover:border-[#B58A56]/60 hover:text-[#F5F1E9]'
                }`}
              >
                All Services
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                    selectedCategory === cat.id
                      ? 'border-[#B58A56] bg-[#B58A56] text-[#0C0C0C]'
                      : 'border-[#F5F1E9]/15 bg-transparent text-[#B8B0A4] hover:border-[#B58A56]/60 hover:text-[#F5F1E9]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8D8579]"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services..."
                aria-label="Search grooming services"
                className="w-full border border-[#F5F1E9]/18 bg-[#0C0C0C] py-2.5 pr-9 pl-10 text-sm text-[#F5F1E9] placeholder-[#8D8579] transition-colors focus:border-[#B58A56]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#8D8579] hover:text-[#F5F1E9]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] space-y-20 px-6 sm:px-8 lg:space-y-28">
          {filteredCategories.length === 0 ? (
            <div className="border border-[#F5F1E9]/12 bg-[#151515] px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#F5F1E9]">No matching services found</p>
              <p className="mt-2 text-sm text-[#B8B0A4]">
                Try clearing your search or selecting another service category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-6 border border-[#B58A56] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#C5A16E] uppercase transition-colors hover:bg-[#B58A56] hover:text-[#0C0C0C]"
              >
                Show All Services
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <Reveal key={category.id} className="scroll-mt-24">
                <div id={category.id} className="scroll-mt-28">
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left sticky editorial summary */}
                    <div className="lg:col-span-4">
                      <div className="lg:sticky lg:top-28">
                        <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.16em] text-[#C5A16E]">
                          {category.index}
                        </span>
                        <h2 className="mt-2 font-serif text-3xl font-medium text-[#F5F1E9] sm:text-4xl">
                          {category.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                          {category.summary}
                        </p>
                        <MediaFrame
                          src={category.image}
                          alt={category.imageAlt}
                          className="mt-6 aspect-[4/3] w-full border border-[#F5F1E9]/10"
                        />
                        <p className="mt-3 text-xs text-[#8D8579]">
                          Contact us for pricing and availability.
                        </p>
                      </div>
                    </div>

                    {/* Right service list */}
                    <div className="lg:col-span-8">
                      <div className="divide-y divide-[#F5F1E9]/12 border-y border-[#F5F1E9]/12">
                        {category.services.map((service) => (
                          <div
                            key={service.name}
                            className="group flex flex-col justify-between gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:gap-6"
                          >
                            <div className="max-w-lg">
                              <h3 className="font-serif text-2xl font-medium text-[#F5F1E9] transition-colors group-hover:text-[#C5A16E]">
                                {service.name}
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#B8B0A4]">
                                {service.description}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-4">
                              <Link
                                to={`/appointments?service=${encodeURIComponent(service.name)}`}
                                className="inline-flex shrink-0 items-center gap-1.5 border border-[#F5F1E9]/20 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase transition-colors hover:border-[#B58A56] hover:bg-[#B58A56] hover:text-[#0C0C0C]"
                              >
                                <span>Enquire</span>
                                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))
          )}

          {/* Quiet closing count & CTA */}
          <div className="flex flex-col items-start justify-between gap-6 border-t border-[#F5F1E9]/12 pt-10 md:flex-row md:items-center">
            <p className="text-sm text-[#B8B0A4]">
              Showing <span className="tabular-nums text-[#F5F1E9]">{totalShown}</span> services ·{' '}
              Contact us for pricing and availability ({BUSINESS.hoursNotice})
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/appointments"
                className="inline-flex items-center gap-2 bg-[#B58A56] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center border border-[#F5F1E9]/25 px-6 py-3 text-xs font-semibold tabular-nums tracking-[0.1em] text-[#F5F1E9] transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
