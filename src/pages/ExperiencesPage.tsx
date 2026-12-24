import { Compass, MapPin } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { propertyExperiences, wayanadDestinations } from '../data/experiences';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackConversionEvent } from '../utils/analytics';

interface ExperiencesPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function ExperiencesPage({ onOpenBooking }: ExperiencesPageProps) {
  usePageMeta({
    title: 'Experiences & Destinations | Fortune Nest – Vythiri, Wayanad',
    description:
      'Discover peaceful forest experiences at Fortune Nest and nearby Wayanad attractions including Pookode Lake, Lakkidi View Point, and En Ooru (Tribal Village), Lakkidi.',
    path: '/experiences/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Experiences', path: '/experiences/' },
    ],
  });

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Explore Vythiri &amp; Wayanad
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Experiences &amp; Destinations
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            From quiet mornings on our forest walkways to iconic viewpoints, lakes, and cultural landmarks across Wayanad.
          </p>
        </div>
      </section>

      {/* Nearby Wayanad Destinations */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Compass className="mx-auto h-7 w-7 text-[#0B5134]" aria-hidden="true" />
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              Nearby Wayanad Attractions
            </h2>
            <p className="mt-2 text-sm text-[#073D25]/75">
              Natural landmarks and scenic viewpoints accessible from Thailakkunnu, Vythiri.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {wayanadDestinations.map((dest) => (
              <article
                key={dest.id}
                className="flex flex-col overflow-hidden rounded-md border border-[#073D25]/12 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ResponsiveImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    width={640}
                    height={360}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-[#073D25]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F7F2E5]">
                    Surrounding Wayanad Region
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="text-[#0B5134]">{dest.category}</span>
                    <span className="text-[#073D25]/65">{dest.distanceNote}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#073D25]">
                    {dest.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#073D25]/80">
                    {dest.description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#073D25]/10 pt-4 text-xs">
                    <span className="text-[#073D25]/70">{dest.travelTimeNote}</span>
                    <a
                      href={dest.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('directions_clicked', {
                          source: `destination_${dest.id}`,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold uppercase tracking-wider text-[#0B5134] hover:text-[#D9AD32]"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Directions
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Property Experiences */}
      <section className="border-t border-[#073D25]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B5134]">
              At the Property
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              The Fortune Nest Rhythm
            </h2>
            <BotanicalDivider className="my-5" />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {propertyExperiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-md border border-[#073D25]/10 bg-[#F7F2E5]/60 p-6"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B5134]">
                  {exp.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#073D25]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#073D25]/80">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="min-h-[48px] rounded-sm bg-[#073D25] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
            >
              Enquire About Your Stay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
