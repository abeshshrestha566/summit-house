import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../data/images';

interface HouseMetric {
  target: number;
  suffix: string;
  label: string;
}

const HOUSE_METRICS: HouseMetric[] = [
  { target: 20, suffix: '+', label: 'Years Operating' },
  { target: 250, suffix: '+', label: 'Expeditions Run' },
  { target: 100, suffix: '+', label: '8,000m Summits' },
  { target: 40, suffix: '+', label: 'Nationalities Guided' },
  { target: 62, suffix: '', label: 'Everest Summits' },
];

function AnimatedCount({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out settling curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function ByTheNumbersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="house-introduction" className="relative isolate overflow-hidden border-y border-white/10 bg-[#080B0A] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src={IMAGES.everestDawn.src} alt="" referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover object-[center_36%] opacity-[0.16] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B0A]/98 via-[#080B0A]/90 to-[#080B0A]/96" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-7 px-4 py-8 min-[390px]:px-5 sm:px-6 sm:py-11 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-12">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-3"
        >
          <p className="font-mono text-[8px] font-semibold tracking-[0.2em] uppercase text-white/55 sm:text-[9px]">Kathmandu Direct · Since 2004</p>
          <h2 className="mt-2 max-w-[230px] font-sans text-[17px] font-semibold leading-[1.08] tracking-[-0.02em] uppercase text-white sm:text-[19px]">
            Proven at<br />Extreme Altitude
          </h2>
          <span className="mt-2.5 block h-px w-7 bg-white/45" aria-hidden="true" />
        </motion.div>

        <div className="grid grid-cols-2 border-t border-white/15 sm:grid-cols-3 sm:border-t-0 lg:col-span-9 lg:grid-cols-5">
          {HOUSE_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`min-h-[82px] px-3 py-4 text-left sm:min-h-0 sm:px-4 sm:py-2 lg:px-5 ${
                idx < 4 ? 'lg:border-r lg:border-white/15' : ''
              } ${idx % 2 === 0 ? 'border-r border-white/15 sm:border-r-0' : ''} ${
                idx < 3 ? 'border-b border-white/15 sm:border-b-0' : ''
              } ${idx < 2 ? 'sm:border-r sm:border-white/15' : ''} ${
                idx === 4 ? 'col-span-2 sm:col-span-1 sm:col-start-2 lg:col-start-auto' : ''
              }`}
            >
              <p className="font-sans text-[28px] font-semibold leading-none tracking-[-0.045em] text-white sm:text-[31px] lg:text-[34px]">
                <AnimatedCount target={metric.target} />
                {metric.suffix && <span className="text-white/55">{metric.suffix}</span>}
              </p>
              <p className="mt-2 font-mono text-[7px] font-medium tracking-[0.14em] uppercase text-white/65 sm:text-[8px] sm:tracking-[0.16em]">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
