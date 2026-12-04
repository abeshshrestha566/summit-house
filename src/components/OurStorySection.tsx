import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';

export function OurStorySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-story"
      className="border-b border-[#E8EAE6] bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: High-Contrast Monochrome Himalayan Portrait + Overlapping Dark Founding Block */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden bg-[#171A18]">
              <motion.img
                src={IMAGES.manasluMassif.src}
                alt={IMAGES.manasluMassif.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[10/11] w-full object-cover grayscale contrast-115 will-change-transform"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Overlapping Bottom-Right Dark Founding Caption Block */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 mt-4 bg-[#171A18] p-7 text-white sm:ml-auto sm:-mt-28 sm:w-[255px] lg:-mr-6"
            >
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#B5A58B]">
                Since 2004
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/85">
                Founded in Solukhumbu by three brothers who grew up beneath Everest.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Monumental 4-Line Stacked Editorial Headline & Story */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 lg:pl-10"
          >
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">
              Our Story
            </p>

            <h2 className="mt-5 font-serif text-[38px] font-normal leading-[0.98] tracking-[-0.035em] text-[#171A18] min-[390px]:text-[42px] sm:text-[58px] lg:text-[66px]">
              <span className="block">The</span>
              <span className="block">Mountains</span>
              <span className="block">Are Our</span>
              <span className="block text-[#536B5B]">Home.</span>
            </h2>

            <div className="mt-8 max-w-md space-y-5 text-[15px] leading-relaxed text-[#747A75]">
              <p>
                We were born in these valleys. We learned the icefall before we learned English. Every expedition we run is led by the people who know this ground best — and who decide, every time, when to climb and when to wait.
              </p>
              <p>
                No sub-contracted teams. No anonymous logistics. One house, one team, from Kathmandu to the summit.
              </p>
            </div>

            <div className="mt-9">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#536B5B] transition-colors hover:text-[#171A18] whitespace-nowrap"
              >
                <span>Discover Our Story</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
