import { AccommodationCard } from '../components/AccommodationCard';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { GROUP_ENQUIRY_OPTION } from '../components/BookingEnquiryForm';
import { accommodations } from '../data/accommodations';
import { usePageMeta } from '../hooks/usePageMeta';

interface AccommodationPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function AccommodationPage({ onOpenBooking }: AccommodationPageProps) {
  usePageMeta({
    title: 'Forest Cottages & Rooms in Vythiri | Fortune Nest Resort',
    description:
      'Explore A-frame cottages, forest-view cottages, and valley view suites at Fortune Nest Resort in Thailakkunnu, Vythiri, Wayanad. Ideal for family stays and nature retreats.',
    path: '/accommodation/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Accommodation', path: '/accommodation/' },
    ],
  });

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Stay With Us
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Accommodation
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Thoughtfully designed cottages and suite spaces surrounded by the quiet greenery of Vythiri.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {accommodations.map((room) => (
              <AccommodationCard
                key={room.id}
                room={room}
                onEnquire={(roomName) => onOpenBooking(roomName)}
              />
            ))}
          </div>

          <div className="mt-14 rounded-md border border-[#073D25]/15 bg-white p-8 text-center shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-[#073D25] sm:text-3xl">
              Planning a Family Gathering or Group Stay?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#073D25]/80">
              Contact us directly for custom room combinations, multi-night stays, or group enquiries tailored to your party size.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking(GROUP_ENQUIRY_OPTION)}
              className="mt-5 min-h-[48px] rounded-sm bg-[#073D25] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
            >
              Enquire for Group Stays
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
