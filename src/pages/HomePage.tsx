import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  MapPin,
  ShieldCheck,
  Trees,
  Users,
} from 'lucide-react';
import { AccommodationCard } from '../components/AccommodationCard';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { FaqSection } from '../components/FaqSection';
import { Lightbox } from '../components/Lightbox';
import { LocationMap } from '../components/LocationMap';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { SectionHeading } from '../components/SectionHeading';
import { accommodations } from '../data/accommodations';
import { propertyExperiences, wayanadDestinations } from '../data/experiences';
import { galleryItems } from '../data/gallery';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

interface HomePageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

const whyChooseItems = [
  {
    icon: Trees,
    title: 'Nature-Inspired Atmosphere',
    text: 'Surrounded by tall shade trees, tropical foliage, and the quiet rhythm of the Western Ghats.',
  },
  {
    icon: Leaf,
    title: 'Peaceful Location',
    text: 'Tucked away in Thailakkunnu, Vythiri, offering genuine calm, fresh mountain air, and silence.',
  },
  {
    icon: HeartHandshake,
    title: 'Comfortable Hospitality',
    text: 'Warm, attentive hospitality paired with clean, well-maintained resort and service villa spaces.',
  },
  {
    icon: Users,
    title: 'Suitable for Families & Groups',
    text: 'Thoughtful cottage and suite layouts suited for couples, families, and small gatherings.',
  },
  {
    icon: Compass,
    title: 'Convenient Access to Wayanad',
    text: 'Well placed for visiting Pookode Lake, Lakkidi View Point, En Ooru (Tribal Village), and Vythiri trails.',
  },
];

export function HomePage({ onOpenBooking }: HomePageProps) {
  usePageMeta({
    title: 'Fortune Nest Resort | Forest Stay in Vythiri, Wayanad',
    description:
      'Discover a peaceful forest retreat in Vythiri, Wayanad. Explore A-frame cottages, forest-view accommodation and comfortable stays. Enquire directly.',
    path: '/',
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const previewGallery = galleryItems.slice(0, 6);

  const handleExploreClick = () => {
    const el = document.getElementById('welcome');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#073D25]">
        <ResponsiveImage
          src="/images/hero-fortune-nest.jpg"
          alt="Fortune Nest Resort and Service Villa surrounded by lush green forest in Vythiri, Wayanad"
          width={1672}
          height={941}
          sizes="100vw"
          priority
          className="absolute inset-0 h-full w-full object-cover object-[center_62%] sm:object-center"
        />
        {/* Refined green overlay keeping the property clearly recognizable while preserving high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#073D25]/72 via-[#073D25]/35 to-[#073D25]/82" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 pt-24 pb-16 text-center text-white sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9AD32] sm:text-sm">
            {siteConfig.tagline}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-[0.12em] text-white sm:text-6xl md:text-7xl">
            {siteConfig.propertyName}
          </h1>
          <div className="mx-auto mt-2 flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#D9AD32]" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F7F2E5] sm:text-sm">
              {siteConfig.propertySubtitle}
            </p>
            <span className="h-px flex-1 bg-[#D9AD32]" />
          </div>

          <BotanicalDivider light className="my-6" />

          <p className="font-serif text-xl italic text-[#F7F2E5] sm:text-2xl">
            {siteConfig.supportingStatement}
          </p>

          <p className="mt-3 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#F7F2E5]/90 sm:text-sm">
            <MapPin className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
            <span>{siteConfig.locationShort}</span>
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="min-h-[48px] w-full rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#073D25] shadow-lg transition-colors duration-200 hover:bg-[#073D25] hover:text-[#D9AD32] sm:w-auto cursor-pointer"
            >
              Enquire About Your Stay
            </button>
            <button
              type="button"
              onClick={handleExploreClick}
              className="min-h-[48px] w-full rounded-sm border border-[#F7F2E5]/70 bg-[#073D25]/45 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] backdrop-blur-sm transition-colors duration-200 hover:border-[#D9AD32] hover:text-[#D9AD32] sm:w-auto cursor-pointer"
            >
              Explore Property
            </button>
          </div>
        </div>
      </section>

      {/* 2. SHORT INTRODUCTION */}
      <section id="welcome" tabIndex={-1} className="bg-[#F7F2E5] py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            eyebrow="Welcome to Fortune Nest"
            title="ESCAPE INTO NATURE"
            subtitle="Discover Fortune Nest, a peaceful retreat in the beautiful surroundings of Vythiri, Wayanad. Experience the charm of nature, relax in a serene atmosphere and enjoy a refreshing escape from everyday life."
          />
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#073D25]/75">
            Set amidst the Western Ghats’ rich biodiversity—where mist drifts over green slopes and native birds and Malabar giant squirrels inhabit the canopy—every stay is shaped by quietude and warm hospitality.
          </p>
        </div>
      </section>

      {/* 3. ACCOMMODATION SHOWCASE */}
      <section className="bg-white py-16 sm:py-22 border-y border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Stay With Us"
              title="Accommodation & Villa Spaces"
              align="left"
              showDivider={false}
            />
            <Link
              to="/accommodation/"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5134] transition-colors hover:text-[#D9AD32]"
            >
              <span>View All Stays</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {accommodations.map((room) => (
              <AccommodationCard
                key={room.id}
                room={room}
                onEnquire={(roomName) => onOpenBooking(roomName)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROPERTY EXPERIENCES & VERIFIED FACILITIES */}
      <section className="bg-[#F7F2E5] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Vythiri Experience"
            title="Life Surrounded by Forest & Mist"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {propertyExperiences.map((exp) => (
              <div
                key={exp.id}
                className="group overflow-hidden rounded-md border border-[#073D25]/10 bg-white transition-all duration-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    src={exp.image}
                    alt={exp.imageAlt}
                    width={640}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {!exp.isPropertyPhoto && (
                    <span className="absolute bottom-2.5 left-2.5 rounded-sm bg-[#073D25]/85 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#F7F2E5]">
                      Wayanad Region
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B5134]">
                    {exp.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#073D25]">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#073D25]/80">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Why Choose Fortune Nest */}
          <div className="mt-16 rounded-md bg-[#073D25] p-8 text-[#F7F2E5] sm:p-10">
            <SectionHeading
              eyebrow="Thoughtful Retreat"
              title="Why Choose Fortune Nest?"
              light
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {whyChooseItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-md border border-[#D9AD32]/20 bg-[#0B5134]/50 p-5 text-center transition-colors hover:border-[#D9AD32]/50"
                  >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD32]/40 bg-[#073D25] text-[#D9AD32]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F7F2E5]/85">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="bg-white py-16 sm:py-22 border-t border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Visual Journey"
              title="Moments Around Fortune Nest"
              align="left"
              showDivider={false}
            />
            <Link
              to="/gallery/"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5134] transition-colors hover:text-[#D9AD32]"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger image: ${item.title}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-[#073D25]/10 text-left cursor-pointer"
              >
                <ResponsiveImage
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={480}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073D25]/85 via-transparent to-transparent opacity-80 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AD32]">
                    {item.category}
                  </p>
                  <p className="font-serif text-lg font-medium">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEARBY DESTINATIONS */}
      <section className="bg-[#F7F2E5] py-16 sm:py-22 border-t border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Explore Wayanad"
              title="Nearby Natural Attractions"
              align="left"
              showDivider={false}
            />
            <Link
              to="/experiences/"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5134] transition-colors hover:text-[#D9AD32]"
            >
              <span>All Experiences &amp; Directions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wayanadDestinations.map((dest) => (
              <article
                key={dest.id}
                className="flex flex-col overflow-hidden rounded-md border border-[#073D25]/12 bg-white shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    width={640}
                    height={400}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B5134]">
                    {dest.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#073D25]">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#073D25]/80">
                    {dest.description}
                  </p>
                  <p className="mt-auto pt-3 text-[11px] font-medium text-[#073D25]/65">
                    {dest.distanceNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION & DIRECTIONS */}
      <section className="bg-[#F7F2E5] py-16 sm:py-22 border-t border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Location"
              title="FIND YOUR NATURE ESCAPE"
              align="left"
              showDivider={false}
            />
          </div>
          <LocationMap />
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 9. FINAL BOOKING CTA */}
      <section className="relative overflow-hidden bg-[#0B5134] py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <ShieldCheck className="mx-auto h-8 w-8 text-[#D9AD32]" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-wide text-white sm:text-5xl">
            YOUR PEACEFUL ESCAPE AWAITS.
          </h2>
          <BotanicalDivider light className="my-6" />
          <p className="text-base text-[#F7F2E5]/90 sm:text-lg">
            Experience the beauty of Wayanad. Plan your stay at Fortune Nest.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="min-h-[48px] rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#073D25] shadow-lg transition-colors duration-200 hover:bg-transparent hover:text-[#D9AD32] cursor-pointer"
            >
              Enquire About Your Stay
            </button>
          </div>
        </div>
      </section>

      <Lightbox
        images={previewGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
