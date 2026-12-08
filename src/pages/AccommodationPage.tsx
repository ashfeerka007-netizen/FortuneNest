import { AccommodationCard } from '../components/AccommodationCard';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { accommodations } from '../data/accommodations';
import { usePageMeta } from '../hooks/usePageMeta';

interface AccommodationPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function AccommodationPage({ onOpenBooking }: AccommodationPageProps) {
  usePageMeta(
    'Accommodation | Fortune Nest – Vythiri, Wayanad',
    'Explore private suites, family service villas, and garden cottages at Fortune Nest in Thailakkunnu, Vythiri, Wayanad.'
  );

  return (
    <div className="pt-24 bg-[#F7F2E5] min-h-screen">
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
            Thoughtfully designed suites, cottages, and service villa spaces surrounded by the quiet greenery of Vythiri.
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
              Contact us directly for custom room combinations, multi-night stays, or full-villa enquiries tailored to your group size.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('Full Property / Group Enquiry')}
              className="mt-5 rounded-sm bg-[#073D25] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
            >
              Enquire for Group Stays
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
