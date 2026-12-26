import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { accommodations } from '../data/accommodations';
import { travelGuides } from '../data/guides';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = travelGuides.find((g) => g.slug === slug);

  usePageMeta({
    title: guide ? guide.seoTitle : 'Vythiri & Wayanad Travel Guides | Fortune Nest Resort',
    description: guide
      ? guide.seoDescription
      : 'Local travel guides for planning a peaceful stay in Vythiri, Wayanad.',
    path: guide ? `/guides/${guide.slug}/` : '/guides/',
    ogImage: guide?.coverImage.src,
    ogType: 'article',
    breadcrumbs: guide
      ? [
          { name: 'Home', path: '/' },
          { name: 'Travel Guides', path: '/guides/' },
          { name: guide.title, path: `/guides/${guide.slug}/` },
        ]
      : undefined,
  });

  useEffect(() => {
    if (!guide) return;
    const base = siteConfig.productionUrl.replace(/\/$/, '');
    const script = document.createElement('script');
    script.id = 'article-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.seoDescription,
      datePublished: guide.publishedDate,
      image: `${base}${guide.coverImage.src}`,
      author: {
        '@type': 'Organization',
        name: 'Fortune Nest – Resort & Service Villa',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fortune Nest – Resort & Service Villa',
        url: `${base}/`,
      },
      mainEntityOfPage: `${base}/guides/${guide.slug}/`,
    });
    document.getElementById('article-ld')?.remove();
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [guide]);

  if (!guide) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F2E5] px-4 pt-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#073D25]">Guide Not Found</h1>
        <Link
          to="/guides/"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-[#073D25] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5]"
        >
          Browse Travel Guides
        </Link>
      </div>
    );
  }

  const relatedRoom = guide.relatedAccommodationSlug
    ? accommodations.find((a) => a.slug === guide.relatedAccommodationSlug)
    : accommodations[0];

  return (
    <article className="min-h-screen bg-[#F7F2E5] pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/guides/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B5134] hover:text-[#073D25]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Vythiri Travel Guides
        </Link>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5134]">
            {guide.category} &bull; {guide.readTime}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#073D25] sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#073D25]/85">{guide.excerpt}</p>
        </header>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#073D25]/15 shadow-sm">
          <ResponsiveImage
            src={guide.coverImage.src}
            alt={guide.coverImage.alt}
            width={guide.coverImage.width}
            height={guide.coverImage.height}
            priority
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          {guide.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">{sec.heading}</h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#073D25]/85">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {relatedRoom && (
          <aside className="mt-12 rounded-lg border border-[#073D25]/15 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5134]">
              Suggested Stay in Vythiri
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#073D25]">
              {relatedRoom.name} ({relatedRoom.category})
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#073D25]/80">
              {relatedRoom.shortDescription}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={`/accommodation/${relatedRoom.slug}/`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#073D25] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E5] hover:bg-[#0B5134]"
              >
                Explore {relatedRoom.name}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact/"
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[#073D25]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] hover:bg-[#073D25]/5"
              >
                Enquire Directly
              </Link>
            </div>
          </aside>
        )}
      </div>
    </article>
  );
}
