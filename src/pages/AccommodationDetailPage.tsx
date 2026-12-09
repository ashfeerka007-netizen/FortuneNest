import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, Check, MessageCircle, Phone, Users } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { Lightbox } from '../components/Lightbox';
import { accommodations } from '../data/accommodations';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

interface AccommodationDetailPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function AccommodationDetailPage({ onOpenBooking }: AccommodationDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const room = accommodations.find((r) => r.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  usePageMeta(
    room ? `${room.name} | Fortune Nest, Vythiri` : 'Accommodation | Fortune Nest',
    room ? room.description : 'Explore accommodation at Fortune Nest in Vythiri, Wayanad.'
  );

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
          to="/accommodation"
          className="mt-6 rounded-sm bg-[#073D25] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5]"
        >
          Back to Accommodation
        </Link>
      </div>
    );
  }

  const lightboxImages = room.images.map((img, i) => ({
    image: img,
    title: `${room.name} — Photo ${i + 1}`,
    caption: room.tagline,
  }));

  return (
    <div className="pt-24 bg-[#F7F2E5] min-h-screen pb-20">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/accommodation"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B5134] hover:text-[#D9AD32]"
        >
          <ArrowLeft className="h-4 w-4" />
          All Accommodation
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <button
              type="button"
              onClick={() => setLightboxIdx(activeImage)}
              className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-md bg-[#073D25] shadow-md cursor-pointer"
            >
              <img
                src={assetUrl(room.images[activeImage])}
                alt={room.name}
                className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
              />
            </button>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {room.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm border-2 bg-[#073D25]/10 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#D9AD32] shadow-md'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={assetUrl(img)}
                    alt={`${room.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block rounded-sm bg-[#073D25] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AD32]">
                {room.category} • {room.availabilityStatus}
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold text-[#073D25]">
                {room.name}
              </h1>
              <p className="mt-2 font-serif text-lg italic text-[#0B5134]">
                {room.tagline}
              </p>
              {room.price && (
                <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#073D25]">
                  {room.price}
                </p>
              )}
            </div>

            <BotanicalDivider className="!justify-start" />

            <p className="text-sm leading-relaxed text-[#073D25]/85 sm:text-base">
              {room.longDescription}
            </p>

            <div className="grid grid-cols-1 gap-3 rounded-md border border-[#073D25]/12 bg-white p-4 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[#72A83B]" />
                <span>{room.guestCapacity}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <BedDouble className="h-4 w-4 text-[#72A83B]" />
                <span>{room.bedConfiguration}</span>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-[#073D25] mb-3">
                Room Facilities
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-sm text-[#073D25]/85 sm:grid-cols-2">
                {room.facilities.map((fac) => (
                  <li key={fac} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#D9AD32] shrink-0" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking(room.name)}
                className="w-full rounded-sm bg-[#073D25] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
              >
                Check Availability &amp; Book
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(`Hello Fortune Nest, I would like to enquire about the ${room.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm border border-[#0B5134]/40 bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B5134] hover:bg-[#0B5134] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-sm border border-[#073D25]/30 bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-[#073D25] hover:bg-[#073D25] hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call Desk
                </a>
              </div>
            </div>
          </div>
        </div>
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
