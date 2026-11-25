import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GALLERY_PHOTOS, type GalleryCategory } from '../data/editorial';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Mountains',
  'Expeditions',
  'Summit Moments',
  'Trekking',
  'Base Camps',
  'Sherpa Culture',
  'Behind the Scenes',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxItems: LightboxItem[] = visiblePhotos.map((p) => ({
    image: p.image,
    title: p.title,
    caption: `${p.title} — ${p.location} (${p.elevation}) · ${IMAGES[p.image].caption}`,
  }));

  return (
    <div className="bg-white">
      <PageHeader
        kicker="Visual Archive"
        title="Himalayan Field Gallery"
        description="Curated editorial photography from Khumbu glaciers, high-altitude ridges, Base Camp operations, and Himalayan valley trails."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-7 lg:px-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-[#171A18] bg-[#171A18] text-white'
                    : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <div key={selectedCategory} className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
            {visiblePhotos.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="break-inside-avoid border border-[#E8EAE6] bg-white p-3 transition-colors hover:border-[#B5A58B]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group block w-full overflow-hidden text-left cursor-pointer"
                >
                  <MediaImage
                    imageKey={photo.image}
                    aspectClassName={
                      photo.aspect === 'tall'
                        ? 'aspect-[3/4]'
                        : photo.aspect === 'wide'
                        ? 'aspect-[16/10]'
                        : 'aspect-[4/3]'
                    }
                    className="group-hover:[&_img]:scale-[1.03]"
                  />
                  <figcaption className="mt-3 px-1 pb-1">
                    <p className="text-[11px] tracking-wider text-[#536B5B]">
                      {photo.category} · <span className="font-mono tabular-nums">{photo.elevation}</span>
                    </p>
                    <p className="mt-1 font-serif text-[21px] text-[#171A18]">{photo.title}</p>
                    <p className="text-[12px] text-[#747A75]">{photo.location}</p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
