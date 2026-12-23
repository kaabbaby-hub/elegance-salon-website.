import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BUSINESS, MEDIA_ASSETS } from '../data/business';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';

const PILLARS = [
  {
    index: '01',
    title: 'Attention to Detail',
    body: 'Clean blending, balanced proportions and sharp finishing lines define every haircut and beard trim.',
  },
  {
    index: '02',
    title: 'Professional Grooming Services',
    body: 'From classic haircuts and fades to straight-razor shaves, hair colour, scalp care and groom packages.',
  },
  {
    index: '03',
    title: 'Customer Experience',
    body: 'Every visit is approached thoughtfully, listening to what suits your routine, hair texture and style preference.',
  },
  {
    index: '04',
    title: 'Modern Haircut Styles',
    body: 'Up-to-date fade techniques, scissor work, textured styling and curly hair care alongside timeless classics.',
  },
  {
    index: '05',
    title: 'Welcoming Salon Environment',
    body: 'A calm, well-kept space in Gudimalkapur where you can step away from the rush and leave looking composed.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us | Elegance Salon, Hyderabad',
    "More than just a haircut. Learn about Elegance Salon's approach to modern men's grooming in Gudimalkapur, Hyderabad.",
  );

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Hero */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              About Elegance Salon
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
              MORE THAN JUST A HAIRCUT.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
              Elegance Salon is a dedicated men&apos;s grooming destination in HUDA Colony,
              Gudimalkapur, Hyderabad, created for gentlemen who value clean haircuts, sharp beard
              work and reliable personal care.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
              Our focus is simple: deliver thoughtful grooming that fits how you look and feel
              every day — whether you are stopping in for a quick shape-up or preparing for a major
              occasion.
            </p>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={MEDIA_ASSETS.salonInterior}
              alt="Minimalist men's grooming interior concept with leather chairs and bronze mirrors"
              className="aspect-[16/10] h-full w-full lg:min-h-[380px]"
              eager
            />
          </div>
        </div>
      </section>

      {/* What Defines the Experience */}
      <section className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              Our Standards
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#F5F1E9]">
              Five Principles Behind Every Appointment
            </h2>
          </div>

          <div className="mt-14 divide-y divide-[#F5F1E9]/12 border-y border-[#F5F1E9]/12">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delayMs={idx * 50}>
                <div className="grid gap-4 py-8 sm:py-10 md:grid-cols-12 md:items-baseline md:gap-8">
                  <div className="md:col-span-1">
                    <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.14em] text-[#C5A16E]">
                      {pillar.index}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl font-medium text-[#F5F1E9] sm:text-[26px]">
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="max-w-2xl text-base leading-relaxed text-[#B8B0A4]">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Pair */}
      <section className="bg-[#151515] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <MediaFrame
                src={MEDIA_ASSETS.heroBarber}
                alt="Barber crafting a modern haircut with precision scissors"
                className="aspect-[16/10] w-full"
              />
            </Reveal>
            <Reveal delayMs={100} className="md:col-span-5">
              <MediaFrame
                src={MEDIA_ASSETS.groomingTools}
                alt="Forged shears, boar-bristle brush, brass razor and warm towel on stone"
                className="aspect-[4/3] h-full w-full"
              />
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-8 border-t border-[#F5F1E9]/12 pt-10 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#C5A16E] uppercase">
                Verified Highlights
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#F5F1E9]/90">
                Rated <span className="tabular-nums">{BUSINESS.googleRating}/5</span> from{' '}
                <span className="tabular-nums">{BUSINESS.googleReviewCount}</span> Google reviews
                and followed by{' '}
                <span className="tabular-nums">{BUSINESS.instagramFollowers}</span> on Instagram at{' '}
                {BUSINESS.instagramHandle}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex shrink-0 items-center justify-center border border-[#F5F1E9]/30 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
              >
                Explore Services
              </Link>
              <Link
                to="/appointments"
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#B58A56] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
