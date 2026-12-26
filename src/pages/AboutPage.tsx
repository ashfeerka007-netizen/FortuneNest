import { BotanicalDivider } from '../components/BotanicalDivider';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

interface AboutPageProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

export function AboutPage({ onOpenBooking }: AboutPageProps) {
  usePageMeta({
    title: 'About Fortune Nest Resort | Service Villa in Vythiri, Wayanad',
    description:
      'Discover the calm forest philosophy of Fortune Nest Resort & Service Villa in Thailakkunnu, Vythiri, Wayanad, Kerala — a nature retreat built for peaceful family stays.',
    path: '/about/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about/' },
    ],
  });

  return (
    <div className="bg-[#F7F2E5] pt-24">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            {siteConfig.tagline}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            About Fortune Nest
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            A quiet resort and service villa crafted around stillness, forest greenery, and unhurried Wayanad hospitality.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-md shadow-lg">
            <ResponsiveImage
              src="/images/property-exterior-deck.jpg"
              alt="Fortune Nest Rose Villa and outdoor deck surrounded by Vythiri forest canopy"
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B5134]">
              The Fortune Nest Concept
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              A Peaceful Forest Ambience
            </h2>
            <div className="h-px w-14 bg-[#D9AD32]" />
            <p className="text-base leading-relaxed text-[#073D25]/85">
              Fortune Nest is envisioned as a calm sanctuary where guests can step away from crowded itineraries and experience Wayanad at a gentler pace. Rather than feeling like a busy hotel, the property embraces the warmth of a boutique resort and the privacy of a service villa.
            </p>
            <p className="text-base leading-relaxed text-[#073D25]/80">
              Here, mornings begin with cool mountain air, mist drifting through tall trees, and the quiet soundtrack of native birdsong—embodying our simple promise: <em>Nature • Peace • Silence</em>.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#073D25]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="order-2 space-y-5 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B5134]">
              Thailakkunnu, Vythiri
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              Surrounded by Wayanad’s Living Greenery
            </h2>
            <div className="h-px w-14 bg-[#D9AD32]" />
            <p className="text-base leading-relaxed text-[#073D25]/85">
              Located in Thailakkunnu, Vythiri, Fortune Nest sits within one of Wayanad’s most verdant pockets of the Western Ghats. Lush foliage, elevated forest walkways, and rolling green slopes frame every view.
            </p>
            <p className="text-base leading-relaxed text-[#073D25]/80">
              The surrounding canopy supports rich Western Ghats biodiversity—from tropical ferns and coffee-shaded groves to native wildlife like the Malabar giant squirrel—reminding guests of the living forest right outside their veranda.
            </p>
          </div>
          <div className="order-1 overflow-hidden rounded-md shadow-lg lg:order-2">
            <ResponsiveImage
              src="/images/wayanad-hills.jpg"
              alt="Misty green mountains of Vythiri, Wayanad"
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-md shadow-lg">
            <ResponsiveImage
              src="/images/valley-bedroom-balcony.jpg"
              alt="Jasmine Villa bedroom opening to forest balcony at Fortune Nest"
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B5134]">
              Our Hospitality Philosophy
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#073D25] sm:text-4xl">
              Comfort, Simplicity &amp; Personal Care
            </h2>
            <div className="h-px w-14 bg-[#D9AD32]" />
            <p className="text-base leading-relaxed text-[#073D25]/85">
              Whether you are visiting as a couple seeking quiet rest, a family holidaying in the hills, or a small group exploring Wayanad, our focus is straightforward: clean, comfortable accommodation, attentive local guidance, and a peaceful environment where you feel genuinely at home.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="min-h-[48px] rounded-sm bg-[#073D25] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
              >
                Enquire About Your Stay
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
