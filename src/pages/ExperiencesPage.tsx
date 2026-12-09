import { Compass } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { propertyExperiences, wayanadDestinations } from '../data/experiences';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

interface ExperiencesPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function ExperiencesPage({ onOpenBooking }: ExperiencesPageProps) {
  usePageMeta(
    'Experiences & Destinations | Fortune Nest – Vythiri, Wayanad',
    'Discover peaceful forest experiences at Fortune Nest and nearby Wayanad attractions including Pookode Lake, Lakkidi View Point, and En Ooru (Tribal Village), Lakkidi.'
  );

  return (
    <div className="pt-24 bg-[#F7F2E5] min-h-screen">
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
            From quiet mornings in our forest garden to iconic viewpoints, lakes, and rainforest trails across Wayanad.
          </p>
        </div>
      </section>

      {/* Nearby Wayanad Destinations */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Compass className="mx-auto h-7 w-7 text-[#0B5134]" />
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
                className="overflow-hidden rounded-md border border-[#073D25]/12 bg-white shadow-sm"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={assetUrl(dest.image)}
                    alt={dest.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="text-[#72A83B]">{dest.category}</span>
                    <span className="text-[#073D25]/60">{dest.distanceNote}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#073D25]">
                    {dest.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#073D25]/80">
                    {dest.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Property Experiences */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#073D25]/10">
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#72A83B]">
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
              className="rounded-sm bg-[#073D25] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
            >
              Book Your Wayanad Retreat
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
