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
import { Lightbox } from '../components/Lightbox';
import { accommodations } from '../data/accommodations';
import { propertyExperiences } from '../data/experiences';
import { galleryItems } from '../data/gallery';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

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
    text: 'Thoughtful room and service villa layouts suited for couples, families, and small gatherings.',
  },
  {
    icon: Compass,
    title: 'Convenient Access to Wayanad',
    text: 'Well placed for visiting Pookode Lake, Lakkidi View Point, En Ooru (Tribal Village), and Vythiri trails.',
  },
];

export function HomePage({ onOpenBooking }: HomePageProps) {
  usePageMeta(
    'Fortune Nest | Resort & Service Villa in Vythiri, Wayanad',
    'Fortune Nest – Resort and Service Villa in Thailakkunnu, Vythiri, Wayanad, Kerala. Nature • Peace • Silence. A peaceful forest-ambience retreat.'
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const previewGallery = galleryItems.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#073D25]">
        <img
          src={assetUrl('/images/hero-fortune-nest.jpg')}
          alt="Fortune Nest Resort and Service Villa surrounded by lush green forest in Vythiri, Wayanad"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#073D25]/70 via-[#073D25]/45 to-[#073D25]/85" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 pt-20 text-center text-white sm:px-6">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.34em] text-[#D9AD32] sm:text-sm">
            {siteConfig.tagline}
          </p>

          <h1 className="animate-fade-up-delay mt-4 font-serif text-5xl font-semibold tracking-[0.12em] text-white sm:text-6xl md:text-7xl">
            {siteConfig.propertyName}
          </h1>
          <div className="animate-fade-up-delay mx-auto mt-2 flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#D9AD32]" />
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#F7F2E5] sm:text-sm">
              {siteConfig.propertySubtitle}
            </p>
            <span className="h-px flex-1 bg-[#D9AD32]" />
          </div>

          <BotanicalDivider light className="my-6" />

          <p className="animate-fade-up-delay-2 font-serif text-xl italic text-[#F7F2E5] sm:text-2xl">
            {siteConfig.supportingStatement}
          </p>

          <p className="animate-fade-up-delay-2 mt-3 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#F7F2E5]/85 sm:text-sm">
            <MapPin className="h-4 w-4 text-[#D9AD32]" />
            <span>{siteConfig.locationShort}</span>
          </p>

          <div className="animate-fade-up-delay-2 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#073D25] shadow-lg transition-all duration-200 hover:bg-transparent hover:text-[#D9AD32] cursor-pointer"
            >
              Book Your Stay
            </button>
            <a
              href="#welcome"
              className="w-full sm:w-auto rounded-sm border border-[#F7F2E5]/60 bg-[#073D25]/35 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F2E5] backdrop-blur-sm transition-all duration-200 hover:border-[#D9AD32] hover:text-[#D9AD32]"
            >
              Explore Property
            </a>
          </div>
        </div>
      </section>

      {/* 2. WELCOME SECTION */}
      <section id="welcome" className="bg-[#F7F2E5] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B5134]">
            Welcome to Fortune Nest
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-wide text-[#073D25] sm:text-5xl">
            ESCAPE INTO NATURE
          </h2>
          <BotanicalDivider className="my-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#073D25]/85 sm:text-lg">
            Discover Fortune Nest, a peaceful retreat in the beautiful surroundings of Vythiri, Wayanad. Experience the charm of nature, relax in a serene atmosphere and enjoy a refreshing escape from everyday life.
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#073D25]/70">
            Set amidst the Western Ghats’ rich biodiversity—where mist drifts over green slopes and native birds and Malabar giant squirrels inhabit the canopy—every stay is shaped by quietude and warm hospitality.
          </p>
        </div>
      </section>

      {/* 3. EXPERIENCE SECTION */}
      <section className="bg-white py-20 sm:py-24 border-y border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B5134]">
              The Vythiri Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              Life Surrounded by Forest &amp; Mist
            </h2>
            <BotanicalDivider className="my-5" />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {propertyExperiences.map((exp) => (
              <div
                key={exp.id}
                className="group overflow-hidden rounded-md border border-[#073D25]/10 bg-[#F7F2E5]/55 transition-all duration-300 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={assetUrl(exp.image)}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#72A83B]">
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
        </div>
      </section>

      {/* 4. ACCOMMODATION PREVIEW */}
      <section className="bg-[#F7F2E5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B5134]">
                Stay With Us
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
                Accommodation &amp; Villa Spaces
              </h2>
            </div>
            <Link
              to="/accommodation"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5134] hover:text-[#D9AD32] transition-colors"
            >
              <span>View All Stays</span>
              <ArrowRight className="h-4 w-4" />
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

      {/* 5. WHY CHOOSE FORTUNE NEST */}
      <section className="bg-[#073D25] py-20 text-[#F7F2E5] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
              Thoughtful Retreat
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Why Choose Fortune Nest?
            </h2>
            <BotanicalDivider light className="my-5" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-md border border-[#D9AD32]/20 bg-[#0B5134]/50 p-6 text-center transition-colors hover:border-[#D9AD32]/50"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD32]/40 bg-[#073D25] text-[#D9AD32]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F2E5]/80">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B5134]">
                Visual Journey
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
                Moments Around Fortune Nest
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5134] hover:text-[#D9AD32] transition-colors"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-[#073D25]/10 text-left cursor-pointer"
              >
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073D25]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D9AD32]">
                    {item.category}
                  </p>
                  <p className="font-serif text-lg font-medium">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION SECTION */}
      <section className="bg-[#F7F2E5] py-20 sm:py-24 border-t border-[#073D25]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B5134]">
                Location
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
                FIND YOUR NATURE ESCAPE
              </h2>
              <div className="h-px w-16 bg-[#D9AD32]" />
              <div className="space-y-1 text-base text-[#073D25]/85">
                <p className="font-semibold text-[#073D25]">Fortune Nest</p>
                <p>Thailakkunnu, Vythiri,</p>
                <p>Wayanad, Kerala, India.</p>
              </div>
              <p className="text-sm leading-relaxed text-[#073D25]/75">
                Peacefully situated in Vythiri—the lush green gateway to Wayanad—with convenient road connectivity from Kozhikode and nearby hill attractions.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={siteConfig.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#073D25] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134]"
                >
                  <MapPin className="h-4 w-4 text-[#D9AD32]" />
                  Get Directions
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#073D25]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#073D25] transition-colors hover:bg-white"
                >
                  Contact Details
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-md border border-[#073D25]/15 bg-white shadow-md">
                <iframe
                  title="Fortune Nest Vythiri Location Map"
                  src={siteConfig.map.embedUrl}
                  className="h-80 w-full sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL BOOKING CTA */}
      <section className="relative overflow-hidden bg-[#0B5134] py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <ShieldCheck className="mx-auto h-8 w-8 text-[#D9AD32]" />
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
              className="rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#073D25] shadow-lg transition-all duration-200 hover:bg-transparent hover:text-[#D9AD32] cursor-pointer"
            >
              Check Availability / Book Now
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
