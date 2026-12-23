import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { MediaFrame } from '../components/MediaFrame';
import { Lightbox } from '../components/Lightbox';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta(
    'Our Gallery | Elegance Salon, Hyderabad',
    'Explore haircuts, skin fades, beard styling, hair transformations and salon interior inspiration from the Elegance Salon design preview.',
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Header */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
                Portfolio &amp; Visuals
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
                Our Gallery
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
                Browse modern haircuts, clean fades, beard styling, hair transformations and salon
                interior inspiration. Click any photograph for a full-screen view.
              </p>
            </div>

            <p className="max-w-sm border border-[#F5F1E9]/12 bg-[#0C0C0C] px-5 py-4 text-xs leading-relaxed text-[#B8B0A4]">
              Illustrative editorial placeholders are displayed for preview purposes and can be
              replaced cleanly with Elegance Salon&apos;s approved photographs.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#F5F1E9]/10 pt-8"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                  activeCategory === category
                    ? 'border-[#B58A56] bg-[#B58A56] text-[#0C0C0C]'
                    : 'border-[#F5F1E9]/15 bg-transparent text-[#B8B0A4] hover:border-[#B58A56]/60 hover:text-[#F5F1E9]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#151515] text-left focus-visible:ring-2 focus-visible:ring-[#C5A16E] ${
                  activeCategory === 'All' && idx === 0
                    ? 'sm:col-span-2 aspect-[16/10]'
                    : 'aspect-[4/3]'
                }`}
                aria-label={`View ${item.title} full screen`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName={`${item.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.05]`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/85 via-[#0C0C0C]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                  <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#F5F1E9]/25 bg-[#0C0C0C]/55 text-[#F5F1E9] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" strokeWidth={1.6} />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#C5A16E] uppercase">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-medium text-[#F5F1E9] sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F5F1E9]/75">
                      {item.caption}
                    </p>
                  </div>
                </MediaFrame>
              </button>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#F5F1E9]/12 pt-10 sm:flex-row sm:items-center">
            <p className="text-sm text-[#B8B0A4]">
              Interested in a specific cut, fade or beard style? Bring a reference to your visit.
            </p>
            <Link
              to="/appointments"
              className="inline-flex shrink-0 items-center gap-2 bg-[#B58A56] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
