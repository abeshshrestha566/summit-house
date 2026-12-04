import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { MediaImage } from './MediaImage';
import { IMAGES, type ImageKey } from '../data/images';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  imageKey?: ImageKey;
  breadcrumb?: { label: string; to?: string }[];
  align?: 'left' | 'center';
}

export function PageHeader({
  kicker,
  title,
  description,
  imageKey,
  breadcrumb,
  align = 'left',
}: PageHeaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const backdropAsset = IMAGES[imageKey ?? 'everestDawn'];

  return (
    <section className="relative overflow-hidden border-b border-[#E8EAE6] bg-white bg-glacial-mist">
      {/* Subtle Monochrome Mountain Texture Dissolving into White Canvas */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={backdropAsset.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center grayscale contrast-110 opacity-[0.11]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-white" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <div className="mx-auto max-w-[1360px] px-6 py-14 lg:px-10 lg:py-20">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-2 text-[12px] text-[#747A75] ${align === 'center' ? 'justify-center' : ''}`}>
              {breadcrumb.map((item, idx) => (
                <span key={item.label} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.to ? (
                    <Link to={item.to} className="hover:text-[#171A18] transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#171A18]">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className={imageKey ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12' : align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={imageKey ? 'lg:col-span-7' : ''}
            >
              <p className="font-mono text-[12px] font-semibold tracking-[0.2em] uppercase text-[#536B5B]">
                {kicker}
              </p>
              <h1 className="mt-3 font-serif text-[40px] leading-[1.08] tracking-tight text-[#171A18] sm:text-[52px]">
                {title}
              </h1>
              <p className={`mt-5 max-w-2xl text-[16px] leading-relaxed text-[#747A75] ${align === 'center' ? 'mx-auto' : ''}`}>
                {description}
              </p>
            </motion.div>

            {imageKey && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 border border-[#E8EAE6] bg-white p-2"
              >
                <MediaImage imageKey={imageKey} aspectClassName="aspect-[16/10]" priority />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

