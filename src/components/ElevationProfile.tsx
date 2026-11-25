import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { CampStop } from '../data/expeditions';

interface ElevationProfileProps {
  camps: CampStop[];
  peakName: string;
  selectedIndex?: number;
  onSelectCamp?: (index: number) => void;
}

export function ElevationProfile({
  camps,
  peakName,
  selectedIndex: controlledIndex,
  onSelectCamp,
}: ElevationProfileProps) {
  const [internalIndex, setInternalIndex] = useState(Math.max(0, camps.length - 1));
  const shouldReduceMotion = useReducedMotion();

  if (camps.length === 0) return null;

  const selectedIndex = controlledIndex ?? internalIndex;
  const setSelectedIndex = (index: number) => {
    if (onSelectCamp) {
      onSelectCamp(index);
    } else {
      setInternalIndex(index);
    }
  };

  const minElev = Math.min(...camps.map((c) => c.elevationMeters));
  const maxElev = Math.max(...camps.map((c) => c.elevationMeters));
  const verticalGain = Math.round(maxElev - minElev);
  const range = Math.max(maxElev - minElev, 500);

  const width = 760;
  const height = 250;
  const padX = 56;
  const padTop = 40;
  const padBottom = 46;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points = camps.map((camp, idx) => {
    const x = camps.length === 1 ? padX + plotW / 2 : padX + (idx / (camps.length - 1)) * plotW;
    const normY = (camp.elevationMeters - minElev) / range;
    const y = padTop + plotH - normY * plotH;
    return { x, y, camp };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`)
    .join(' ');
  const areaPath = `M ${points[0].x},${height - padBottom} L ${points
    .map((p) => `${p.x},${p.y}`)
    .join(' L ')} L ${points[points.length - 1].x},${height - padBottom} Z`;

  const selected = camps[selectedIndex] ?? camps[0];

  return (
    <div className="relative overflow-hidden border border-[#E8EAE6] bg-alpine-surface p-6 lg:p-7">
      <div
        className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-90"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E8EAE6] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#536B5B]">
              Camp-by-Camp Ascent Profile
            </p>
            <h3 className="mt-1 font-serif text-[24px] text-[#171A18]">
              {peakName} Vertical Progression
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[12px] font-mono tabular-nums">
            <span className="text-[#747A75]">
              Vertical Gain: +{verticalGain.toLocaleString()}m
            </span>
            <span className="text-[#536B5B] font-medium">
              {selected.name}: {selected.elevationMeters.toLocaleString()}m
            </span>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[560px]"
            role="img"
            aria-label={`Elevation profile diagram for ${peakName}`}
          >
            <defs>
              <linearGradient id="alpineRidgeFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#536B5B" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#536B5B" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal elevation reference lines */}
            {[0.25, 0.5, 0.75].map((ratio) => {
              const gridY = padTop + plotH * ratio;
              return (
                <line
                  key={ratio}
                  x1={padX}
                  y1={gridY}
                  x2={width - padX}
                  y2={gridY}
                  stroke="#E8EAE6"
                  strokeDasharray="2 4"
                  strokeWidth="1"
                />
              );
            })}

            {/* Baseline grid */}
            <line
              x1={padX}
              y1={height - padBottom}
              x2={width - padX}
              y2={height - padBottom}
              stroke="#E8EAE6"
              strokeWidth="1"
            />

            <motion.path
              d={areaPath}
              fill="url(#alpineRidgeFill)"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d={linePath}
              fill="none"
              stroke="#536B5B"
              strokeWidth="2"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            />

            {points.map((pt, i) => {
              const isActive = i === selectedIndex;
              return (
                <g
                  key={pt.camp.name}
                  onClick={() => setSelectedIndex(i)}
                  className="cursor-pointer"
                >
                  <line
                    x1={pt.x}
                    y1={pt.y}
                    x2={pt.x}
                    y2={height - padBottom}
                    stroke={isActive ? '#536B5B' : '#E8EAE6'}
                    strokeDasharray="3 3"
                    strokeOpacity={isActive ? 0.55 : 1}
                  />
                  {isActive && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={10}
                      fill="none"
                      stroke="#B5A58B"
                      strokeWidth="1.2"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 5.5 : 4}
                    fill={isActive ? '#171A18' : '#FFFFFF'}
                    stroke="#536B5B"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    className={`font-mono text-[11px] ${
                      isActive ? 'fill-[#171A18] font-semibold' : 'fill-[#747A75]'
                    }`}
                  >
                    {pt.camp.elevationMeters.toLocaleString()}m
                  </text>
                  <text
                    x={pt.x}
                    y={height - 18}
                    textAnchor="middle"
                    className={`font-sans text-[11px] ${
                      isActive ? 'fill-[#171A18] font-medium' : 'fill-[#747A75]'
                    }`}
                  >
                    {pt.camp.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[#E8EAE6] pt-4 text-[13px] md:flex-row md:items-center">
          <div className="flex flex-wrap gap-1.5">
            {camps.map((c, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`relative border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'border-[#171A18] text-white'
                      : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`camp-btn-${peakName}`}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#171A18]"
                    />
                  )}
                  <span className="relative z-10">{c.name}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={selected.name}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] text-[#747A75] md:text-right"
            >
              <span className="font-medium text-[#171A18]">{selected.name}:</span> {selected.note}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
