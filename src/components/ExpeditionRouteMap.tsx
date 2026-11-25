import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';
import type { CampStop } from '../data/expeditions';

interface ExpeditionRouteMapProps {
  camps: CampStop[];
  peakName: string;
  region: string;
  imageKey: ImageKey;
  selectedIndex: number;
  onSelectCamp: (index: number) => void;
}

export function ExpeditionRouteMap({
  camps,
  peakName,
  region,
  imageKey,
  selectedIndex,
  onSelectCamp,
}: ExpeditionRouteMapProps) {
  const shouldReduceMotion = useReducedMotion();

  if (camps.length === 0) return null;

  const safeIndex = Math.min(Math.max(selectedIndex, 0), camps.length - 1);
  const selected = camps[safeIndex];
  const selectedImage = IMAGES[imageKey];
  const highestElevation = Math.max(...camps.map((camp) => camp.elevationMeters));
  const progress = ((safeIndex + 1) / camps.length) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8EAE6] bg-[#F6F7F4] text-[#171A18] shadow-[0_24px_64px_-48px_rgba(23,26,24,0.35)]">
      <div className="px-5 pt-7 sm:px-8 sm:pt-9 lg:px-10 lg:pt-11">
        <p className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[#536B5B] sm:text-[11px]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>The Route</span>
          <span className="text-[#B8C0B9]">/</span>
          <span className="text-[#747A75]">{peakName} · {region}</span>
        </p>
        <h3 className="mt-3 max-w-4xl font-serif text-[34px] font-normal leading-[1.02] tracking-[-0.03em] text-[#171A18] sm:text-[42px] lg:text-[50px]">
          The way to
          <span className="ml-2 text-[#536B5B]">{highestElevation.toLocaleString()} m</span>
        </h3>
        <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-[#747A75] sm:text-[14px]">
          Follow the ascent one camp at a time. Select a stage to see its altitude, field note and route view.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-7 px-5 pb-6 sm:px-8 sm:pb-8 lg:mt-9 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-10">
        <div className="lg:col-span-6">
          <div className="relative min-h-[360px] overflow-hidden rounded-xl bg-[#263A30] sm:min-h-[440px] lg:sticky lg:top-32 lg:min-h-[620px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${imageKey}-${safeIndex}`}
                src={selectedImage.src}
                alt={selectedImage.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101413]/90 via-[#101413]/10 to-[#101413]/5" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3 font-mono text-[9px] font-medium tracking-[0.18em] uppercase text-white/70 sm:text-[10px]">
                <span>Stage {String(safeIndex + 1).padStart(2, '0')} / {String(camps.length).padStart(2, '0')}</span>
                <span>{selected.elevationMeters.toLocaleString()} m</span>
              </div>
              <h4 className="mt-2 font-serif text-[32px] leading-none text-white sm:text-[42px]">
                {selected.name}
              </h4>
              <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-white/75 sm:text-[14px]">
                {selected.note}
              </p>
              <div className="mt-5 h-px w-full bg-white/25">
                <motion.div
                  className="h-full bg-[#B5A58B]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </div>
          <p className="mt-3 flex items-center justify-between gap-4 text-[11px] text-[#747A75]">
            <span>{selectedImage.caption}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#536B5B]" aria-hidden="true" />
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative pl-5 before:absolute before:bottom-5 before:left-[4px] before:top-2 before:w-px before:bg-[#DDE2DC] sm:pl-6">
            {camps.map((camp, index) => {
              const isSelected = index === safeIndex;
              const isReached = index <= safeIndex;

              return (
                <motion.button
                  key={camp.name}
                  type="button"
                  onClick={() => onSelectCamp(index)}
                  whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  aria-pressed={isSelected}
                  className={`group relative mb-2 block w-full rounded-xl border p-4 pl-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#536B5B] sm:p-5 sm:pl-7 ${isSelected ? 'border-[#C7D0C8] bg-white text-[#171A18] shadow-[0_12px_28px_-24px_rgba(23,26,24,0.45)]' : 'border-transparent text-[#747A75] hover:border-[#E8EAE6] hover:bg-white/70'}`}
                >
                  <span
                    className={`absolute -left-[5px] top-[7px] h-[10px] w-[10px] rounded-full border-2 transition-colors ${
                      isSelected
                        ? 'border-[#536B5B] bg-[#536B5B] ring-4 ring-[#536B5B]/15'
                        : isReached
                          ? 'border-[#B5A58B] bg-[#B5A58B]'
                          : 'border-[#C7D0C8] bg-[#F6F7F4] group-hover:border-[#536B5B]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[9px] font-medium tracking-[0.18em] uppercase text-[#747A75] sm:text-[10px]">
                    {camp.elevationMeters.toLocaleString()} m
                    <span className="px-2 text-[#B8C0B9]">/</span>
                    Stage {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`mt-1 block font-serif text-[22px] font-medium leading-tight tracking-[-0.02em] sm:text-[26px] ${isSelected ? 'text-[#171A18]' : 'text-[#59615B] group-hover:text-[#171A18]'}`}>
                    {camp.name}
                  </span>
                  <span className="mt-1.5 block max-w-xl text-[12px] leading-relaxed text-[#747A75] sm:text-[13px]">
                    {camp.note}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
