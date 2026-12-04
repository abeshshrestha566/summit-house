import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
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
  const stageListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stages = stageListRef.current?.querySelectorAll<HTMLElement>('[data-route-stage]');
    if (!stages?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));

        const stage = visible[0]?.target as HTMLElement | undefined;
        if (stage) onSelectCamp(Number(stage.dataset.routeStage));
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0.01 }
    );

    stages.forEach((stage) => observer.observe(stage));
    return () => observer.disconnect();
  }, [camps.length, onSelectCamp]);

  if (camps.length === 0) return null;

  const safeIndex = Math.min(Math.max(selectedIndex, 0), camps.length - 1);
  const selected = camps[safeIndex];
  const selectedImage = IMAGES[imageKey];
  const highestElevation = Math.max(...camps.map((camp) => camp.elevationMeters));
  const progress = ((safeIndex + 1) / camps.length) * 100;

  return (
    <div className="overflow-hidden rounded-[18px] border border-[#25322F] bg-[#111A18] text-white shadow-[0_32px_80px_-52px_rgba(8,18,15,0.8)]">
      <div className="border-b border-white/10 px-6 pb-8 pt-9 sm:px-9 sm:pb-10 sm:pt-11 lg:px-12 lg:pt-12">
        <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B5A58B]">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>The route</span>
          <span className="text-white/25">/</span>
          <span className="text-white/60">{peakName} · {region}</span>
        </p>
        <h3 className="mt-5 max-w-4xl font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-normal leading-[0.96] tracking-[-0.04em] text-white">
          Base to {highestElevation.toLocaleString()} m
        </h3>
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#AAB8B3]">
          Follow the route stage by stage. The field view updates as you move through the ascent.
        </p>
      </div>

      <div className="grid gap-10 px-6 py-10 sm:px-9 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-16">
        <div className="hidden self-start lg:sticky lg:top-28 lg:block lg:h-[68svh] lg:min-h-[540px] lg:max-h-[760px]">
          <div className="relative h-full overflow-hidden rounded-[14px] bg-[#1A2723]">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${imageKey}-${safeIndex}`}
                src={selectedImage.src}
                alt={selectedImage.alt}
                loading="lazy"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07100D]/95 via-[#07100D]/18 to-[#07100D]/10" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-7 xl:p-9">
              <div className="flex items-center justify-between gap-4 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-white/65">
                <span>Stage {String(safeIndex + 1).padStart(2, '0')} / {String(camps.length).padStart(2, '0')}</span>
                <span className="text-[#D2BE98]">{selected.elevationMeters.toLocaleString()} m</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selected.name}-${safeIndex}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                >
                  <h4 className="mt-3 font-serif text-[38px] leading-none tracking-[-0.03em] text-white xl:text-[46px]">{selected.name}</h4>
                  <p className="mt-4 max-w-lg text-[14px] leading-6 text-white/72">{selected.note}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-7 h-px w-full bg-white/20">
                <motion.div
                  className="h-full bg-[#C6AE82]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="mt-4 text-[11px] leading-5 text-white/48">{selectedImage.caption}</p>
            </div>
          </div>
        </div>

        <div ref={stageListRef} className="relative border-l border-white/15 pl-7 sm:pl-9">
          {camps.map((camp, index) => {
            const isSelected = index === safeIndex;
            const isReached = index <= safeIndex;

            return (
              <button
                key={`${camp.name}-${camp.elevationMeters}`}
                type="button"
                data-route-stage={index}
                onClick={() => onSelectCamp(index)}
                aria-current={isSelected ? 'step' : undefined}
                className="group relative block min-h-[180px] w-full pb-14 text-left last:min-h-0 last:pb-0 focus-visible:outline-none sm:min-h-[205px]"
              >
                <span
                  className={`absolute -left-[33px] top-2 h-[10px] w-[10px] rounded-full border-2 transition-all duration-500 sm:-left-[41px] ${
                    isSelected
                      ? 'border-[#C6AE82] bg-[#C6AE82] ring-4 ring-[#C6AE82]/15'
                      : isReached
                        ? 'border-[#8FA39B] bg-[#8FA39B]'
                        : 'border-[#56645F] bg-[#111A18] group-hover:border-[#AAB8B3]'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8FA39B]">
                  {camp.elevationMeters.toLocaleString()} m · Stage {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`mt-3 block font-serif text-[clamp(1.7rem,3.4vw,2.65rem)] leading-[1.02] tracking-[-0.03em] transition-colors duration-500 ${isSelected ? 'text-white' : 'text-white/38 group-hover:text-white/70'}`}>
                  {camp.name}
                </span>
                <span className={`mt-4 block max-w-md text-[14px] leading-6 transition-colors duration-500 ${isSelected ? 'text-[#B7C4BF]' : 'text-[#74827D] group-hover:text-[#9EACA7]'}`}>
                  {camp.note}
                </span>
                <span className="mt-5 block font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#C6AE82] lg:hidden">
                  {isSelected ? 'Current route stage' : 'Select stage'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
