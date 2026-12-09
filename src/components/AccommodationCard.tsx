import { Link } from 'react-router-dom';
import { BedDouble, Check, Users } from 'lucide-react';
import type { Accommodation } from '../data/accommodations';
import { assetUrl } from '../utils/assetUrl';

interface AccommodationCardProps {
  room: Accommodation;
  onEnquire: (roomName: string) => void;
}

export function AccommodationCard({ room, onEnquire }: AccommodationCardProps) {
  const statusStyles: Record<Accommodation['availabilityStatus'], string> = {
    Available: 'bg-[#72A83B]/15 text-[#0B5134] border-[#72A83B]/40',
    Limited: 'bg-[#D9AD32]/20 text-[#073D25] border-[#D9AD32]/50',
    'On Request': 'bg-[#073D25]/10 text-[#073D25] border-[#073D25]/25',
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-[#073D25]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/accommodation/${room.slug}`} className="relative aspect-[4/3] overflow-hidden bg-[#073D25]/10">
        <img
          src={assetUrl(room.images[0])}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 rounded-sm bg-[#073D25]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] backdrop-blur-sm">
          {room.category}
        </div>
        <div
          className={`absolute right-3.5 top-3.5 rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-white/95 backdrop-blur-sm ${
            statusStyles[room.availabilityStatus]
          }`}
        >
          {room.availabilityStatus}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/accommodation/${room.slug}`}>
            <h3 className="font-serif text-2xl font-semibold text-[#073D25] transition-colors group-hover:text-[#0B5134]">
              {room.name}
            </h3>
          </Link>
        </div>

        {room.price && (
          <p className="mt-1 text-xs font-semibold tracking-wider text-[#0B5134] uppercase">
            {room.price}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#073D25]/80">
          {room.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 border-y border-[#073D25]/10 py-3.5 text-xs text-[#073D25]/85 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#72A83B] shrink-0" />
            <span>{room.guestCapacity}</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="h-4 w-4 text-[#72A83B] shrink-0" />
            <span>{room.bedConfiguration}</span>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-[#073D25]/75">
          {room.facilities.slice(0, 4).map((item) => (
            <li key={item} className="flex items-center gap-1.5 truncate">
              <Check className="h-3.5 w-3.5 text-[#D9AD32] shrink-0" />
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onEnquire(room.name)}
            className="flex-1 rounded-sm bg-[#073D25] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
          >
            Enquire Now
          </button>
          <Link
            to={`/accommodation/${room.slug}`}
            className="rounded-sm border border-[#073D25]/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#073D25] transition-colors hover:border-[#073D25] hover:bg-[#F7F2E5]"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
