import { useState } from 'react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { Lightbox } from '../components/Lightbox';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

export function GalleryPage() {
  usePageMeta(
    'Photo Gallery | Fortune Nest – Vythiri, Wayanad',
    'View photographs of Fortune Nest property exterior, accommodation, gardens, wildlife, and Wayanad landscapes.'
  );

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-24 bg-[#F7F2E5] min-h-screen">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Visual Journey
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Gallery
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Glimpses of Fortune Nest, our forest surroundings, gardens, and the natural beauty of Vythiri.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pb-10">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#073D25] text-[#D9AD32]'
                    : 'border border-[#073D25]/20 bg-white text-[#073D25] hover:border-[#073D25]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-white shadow-sm text-left cursor-pointer"
              >
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073D25]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AD32]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium">{item.title}</p>
                  <p className="mt-1 text-xs text-[#F7F2E5]/85">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
