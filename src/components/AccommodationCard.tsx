import { Link } from 'react-router-dom';
import { BedDouble, Check, Users } from 'lucide-react';
import type { Accommodation } from '../data/accommodations';
import { ResponsiveImage } from './ResponsiveImage';

interface AccommodationCardProps {
  room: Accommodation;
  onEnquire: (roomName: string) => void;
}

export function AccommodationCard({ room, onEnquire }: AccommodationCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-[#073D25]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        to={`/accommodation/${room.slug}/`}
        className="relative aspect-[4/3] overflow-hidden bg-[#073D25]/10"
      >
        <ResponsiveImage
          src={room.coverImage.src}
          alt={room.coverImage.alt}
          width={room.coverImage.width}
          height={room.coverImage.height}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 rounded-sm bg-[#073D25]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] backdrop-blur-sm">
          {room.category}
        </div>
        <div className="absolute right-3.5 top-3.5 rounded-sm border border-[#073D25]/25 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#073D25] backdrop-blur-sm">
          {room.enquiryStatus}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link to={`/accommodation/${room.slug}/`}>
          <h3 className="font-serif text-2xl font-semibold text-[#073D25] transition-colors group-hover:text-[#0B5134]">
            {room.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#0B5134]">
          {room.tariffDisplay}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#073D25]/85">
          {room.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 border-y border-[#073D25]/10 py-3.5 text-xs text-[#073D25]/85 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-[#72A83B]" aria-hidden="true" />
            <span>{room.guestCapacityLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="h-4 w-4 shrink-0 text-[#72A83B]" aria-hidden="true" />
            <span>{room.bedConfiguration}</span>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-[#073D25]/80">
          {room.verifiedAmenities.slice(0, 4).map((item) => (
            <li key={item} className="flex items-center gap-1.5 truncate">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#D9AD32]" aria-hidden="true" />
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onEnquire(room.name)}
            className="min-h-[44px] flex-1 rounded-sm bg-[#073D25] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
          >
            Enquire Now
          </button>
          <Link
            to={`/accommodation/${room.slug}/`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#073D25]/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#073D25] transition-colors hover:border-[#073D25] hover:bg-[#F7F2E5]"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
