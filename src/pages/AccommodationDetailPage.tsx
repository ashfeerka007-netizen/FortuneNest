import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Accessibility,
  ArrowLeft,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { AccommodationCard } from '../components/AccommodationCard';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { Lightbox } from '../components/Lightbox';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { accommodations } from '../data/accommodations';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackConversionEvent } from '../utils/analytics';

interface AccommodationDetailPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function AccommodationDetailPage({ onOpenBooking }: AccommodationDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const room = accommodations.find((r) => r.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const seoTitlesBySlug: Record<string, string> = {
    'a-frame-cottage': 'A-Frame Cottage in Vythiri, Wayanad | Fortune Nest',
    'valley-forest-view-cottage': 'Forest View Cottage in Vythiri | Fortune Nest Wayanad',
    'suite-room': 'Valley View Suite in Vythiri | Fortune Nest Resort',
  };

  usePageMeta({
    title: room
      ? seoTitlesBySlug[room.slug] || `${room.name} | Fortune Nest, Vythiri`
      : 'Forest Cottages & Rooms in Vythiri | Fortune Nest Resort',
    description: room
      ? room.shortDescription
      : 'Explore accommodation at Fortune Nest Resort in Vythiri, Wayanad.',
    path: room ? `/accommodation/${room.slug}/` : '/accommodation/',
    ogImage: room?.coverImage.src,
    breadcrumbs: room
      ? [
          { name: 'Home', path: '/' },
          { name: 'Accommodation', path: '/accommodation/' },
          { name: room.name, path: `/accommodation/${room.slug}/` },
        ]
      : undefined,
  });

  if (!room) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F2E5] px-4 pt-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#073D25]">
          Accommodation Not Found
        </h1>
        <p className="mt-3 text-sm text-[#073D25]/80">
          The room category you are looking for could not be found.
        </p>
        <Link
          to="/accommodation/"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-[#073D25] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5]"
        >
          Back to Accommodation
        </Link>
      </div>
    );
  }

  const relatedRooms = accommodations.filter((r) => r.slug !== room.slug);

  const lightboxImages = room.gallery.map((img, i) => ({
    image: img.src,
    title: `${room.name} — Photo ${i + 1}`,
    alt: img.alt,
    caption: img.alt,
  }));

  const currentImg = room.gallery[activeImage] ?? room.gallery[0];

  const handlePrev = () => {
    setActiveImage((prev) => (prev - 1 + room.gallery.length) % room.gallery.length);
  };

  const handleNext = () => {
    setActiveImage((prev) => (prev + 1) % room.gallery.length);
  };

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24 pb-20">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#073D25]/75">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-[#0B5134] underline-offset-2 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                to="/accommodation/"
                className="hover:text-[#0B5134] underline-offset-2 hover:underline"
              >
                Accommodation
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#073D25]" aria-current="page">
              {room.name}
            </li>
          </ol>
        </nav>

        <Link
          to="/accommodation/"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B5134] hover:text-[#D9AD32]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Accommodation
        </Link>

        <div className="mt-4 grid gap-10 lg:grid-cols-12">
          {/* Accessible Image Carousel */}
          <div
            className="space-y-4 lg:col-span-7"
            role="region"
            aria-roledescription="carousel"
            aria-label={`${room.name} photo gallery`}
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-md bg-[#073D25] shadow-md">
              <ResponsiveImage
                src={currentImg.src}
                alt={currentImg.alt}
                width={currentImg.width}
                height={currentImg.height}
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
                className="h-full w-full object-contain"
              />

              {room.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous room photo"
                    className="absolute left-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#073D25]/80 text-white hover:bg-[#073D25] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next room photo"
                    className="absolute right-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#073D25]/80 text-white hover:bg-[#073D25] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setLightboxIdx(activeImage)}
                aria-label="View current photo fullscreen"
                className="absolute bottom-3 right-3 flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[#073D25]/85 px-3 py-2 text-xs font-medium text-white hover:bg-[#073D25] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#D9AD32]" aria-hidden="true" />
                <span>
                  {activeImage + 1} / {room.gallery.length}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {room.gallery.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Show photo ${idx + 1} of ${room.gallery.length}`}
                  aria-pressed={activeImage === idx}
                  className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm border-2 bg-[#073D25]/10 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#D9AD32] shadow-md'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ResponsiveImage
                    src={img.src}
                    alt={`${room.name} thumbnail ${idx + 1}`}
                    width={img.width}
                    height={img.height}
                    sizes="120px"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Room Details */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="inline-block rounded-sm bg-[#073D25] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AD32]">
                {room.category} • {room.enquiryStatus}
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold text-[#073D25]">
                {room.name}
              </h1>
              <p className="mt-2 font-serif text-lg italic text-[#0B5134]">
                {room.tagline}
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#073D25]">
                {room.tariffDisplay}
              </p>
            </div>

            <BotanicalDivider className="!justify-start" />

            <p className="text-sm leading-relaxed text-[#073D25]/85 sm:text-base">
              {room.detailedDescription}
            </p>

            <div className="grid grid-cols-1 gap-3 rounded-md border border-[#073D25]/12 bg-white p-4 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
                <span>{room.guestCapacityLabel}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <BedDouble className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
                <span>{room.bedConfiguration}</span>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-xl font-semibold text-[#073D25]">
                Verified Room Facilities
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-sm text-[#073D25]/85 sm:grid-cols-2">
                {room.verifiedAmenities.map((fac) => (
                  <li key={fac} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#D9AD32]" aria-hidden="true" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 rounded-md border border-[#073D25]/12 bg-white p-4 text-xs leading-relaxed text-[#073D25]/80">
              <p className="flex items-start gap-2">
                <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5134]" aria-hidden="true" />
                <span>
                  <strong className="text-[#073D25]">Access note:</strong> {room.accessibilityNotes}
                </span>
              </p>
              {room.importantGuestInfo.map((info) => (
                <p key={info} className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#72A83B]" aria-hidden="true" />
                  <span>{info}</span>
                </p>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking(room.name)}
                className="min-h-[48px] w-full rounded-sm bg-[#073D25] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
              >
                Enquire for Availability &amp; Tariff
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(`Hello Fortune Nest, I would like to enquire about the ${room.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_clicked', {
                      source: 'room_detail',
                      roomCategory: room.name,
                    })
                  }
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#0B5134]/40 bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B5134] transition-colors hover:bg-[#0B5134] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() =>
                    trackConversionEvent('telephone_clicked', {
                      source: 'room_detail',
                      roomCategory: room.name,
                    })
                  }
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#073D25]/30 bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-[#073D25] transition-colors hover:bg-[#073D25] hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Accommodation */}
        {relatedRooms.length > 0 && (
          <section className="mt-20 border-t border-[#073D25]/12 pt-14">
            <h2 className="font-serif text-3xl font-semibold text-[#073D25]">
              Other Stays at Fortune Nest
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {relatedRooms.map((other) => (
                <AccommodationCard
                  key={other.id}
                  room={other}
                  onEnquire={(roomName) => onOpenBooking(roomName)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
