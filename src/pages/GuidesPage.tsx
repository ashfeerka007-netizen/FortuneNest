import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { travelGuides } from '../data/guides';
import { usePageMeta } from '../hooks/usePageMeta';

export function GuidesPage() {
  usePageMeta({
    title: 'Vythiri & Wayanad Travel Guides | Fortune Nest Resort',
    description:
      'Read practical Wayanad travel guides on places to visit near Vythiri, A-frame cottage stays, seasonal weather, and planning a peaceful family stay.',
    path: '/guides/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Guides', path: '/guides/' },
    ],
  });

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24 pb-20">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Wayanad Travel Notes
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Vythiri &amp; Wayanad Travel Guides
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Thoughtful local guides to help you plan a calm forest stay in Vythiri, Wayanad.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {travelGuides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col overflow-hidden rounded-lg border border-[#073D25]/15 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <Link to={`/guides/${guide.slug}/`} className="block aspect-[16/10] overflow-hidden">
                <ResponsiveImage
                  src={guide.coverImage.src}
                  alt={guide.coverImage.alt}
                  width={guide.coverImage.width}
                  height={guide.coverImage.height}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B5134]">
                  <BookOpen className="h-3.5 w-3.5 text-[#D9AD32]" aria-hidden="true" />
                  <span>{guide.category}</span>
                  <span>&bull;</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#073D25]">
                  <Link to={`/guides/${guide.slug}/`} className="hover:text-[#0B5134]">
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#073D25]/80">
                  {guide.excerpt}
                </p>
                <Link
                  to={`/guides/${guide.slug}/`}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] hover:text-[#0B5134]"
                >
                  Read Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <BotanicalDivider />
        </div>
      </section>
    </div>
  );
}
