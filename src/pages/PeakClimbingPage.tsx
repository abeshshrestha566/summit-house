import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  Mountain,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { getPeakClimbing } from '../data/expeditions';
import { PortfolioHero } from '../components/PortfolioHero';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

/* ---------- Technical progression data ---------- */

interface TierPeak {
  slug: string;
  name: string;
  alt: number;
  requiresExperience?: boolean;
}

interface Tier {
  id: string;
  kicker: string;
  grade: string;
  title: string;
  blurb: string;
  bestFor: string;
  skills: string[];
  peaks: TierPeak[];
}

const TIERS: Tier[] = [
  {
    id: '01',
    kicker: 'Tier 01 · Glaciated Grade II',
    grade: 'Glaciated Grade II',
    title: 'Foundational 6,000m Summits',
    blurb:
      'Island Peak (6,189m) and Mera Peak (6,476m) introduce glacier rope travel, crampon front-pointing, and fixed-line ascenders to fit high-altitude trekkers.',
    bestFor: 'Fit high-altitude trekkers taking their first step into climbing',
    skills: ['Glacier rope travel', 'Crampon front-pointing', 'Fixed-line ascender technique'],
    peaks: [
      { slug: 'island-peak', name: 'Island Peak', alt: 6189 },
      { slug: 'mera-peak', name: 'Mera Peak', alt: 6476 },
    ],
  },
  {
    id: '02',
    kicker: 'Tier 02 · Technical Grade III–IV',
    grade: 'Technical Grade III–IV',
    title: 'Technical Ridges & Granite',
    blurb:
      'Lobuche East (6,119m), Chulu East (6,584m), and Ama Dablam (6,812m) demand confident rock-in-crampons movement, steep rappelling, and exposed ridge composure.',
    bestFor: 'Climbers confident moving on rock in crampons',
    skills: ['Rock-in-crampons movement', 'Steep rappelling', 'Exposed ridge composure'],
    peaks: [
      { slug: 'lobuche-east', name: 'Lobuche East', alt: 6119 },
      { slug: 'chulu-east', name: 'Chulu East', alt: 6584 },
      { slug: 'ama-dablam', name: 'Ama Dablam', alt: 6812, requiresExperience: true },
    ],
  },
  {
    id: '03',
    kicker: 'Tier 03 · 7,000m Bridge',
    grade: '7,000m Bridge',
    title: '8,000m Qualification Peaks',
    blurb:
      'Himlung Himal (7,126m) and Baruntse (7,129m) build multi-camp rotation endurance above 7,000 metres without supplemental oxygen—essential prep before Everest or Manaslu.',
    bestFor: 'Climbers preparing for Everest or Manaslu',
    skills: [
      'Multi-camp rotation endurance',
      'Climbing above 7,000m without supplemental oxygen',
      'Preparation for Everest or Manaslu',
    ],
    peaks: [
      { slug: 'himlung-himal', name: 'Himlung Himal', alt: 7126 },
      { slug: 'baruntse', name: 'Baruntse', alt: 7129, requiresExperience: true },
    ],
  },
];

const MIN_ALT = 6000;
const MAX_ALT = 7200;
const AXIS_TICKS = [6000, 6300, 6600, 6900, 7200];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const xPct = (alt: number) => 4 + ((alt - MIN_ALT) / (MAX_ALT - MIN_ALT)) * 92;
const fmtAlt = (alt: number) => `${alt.toLocaleString()}m`;
const pad = (n: number) => String(n).padStart(2, '0');

const ALL_PEAKS = TIERS.flatMap((tier, tierIndex) => tier.peaks.map((p) => ({ ...p, tierIndex }))).sort(
  (a, b) => a.alt - b.alt
);

/* ---------- Technical progression section ---------- */

function TechnicalProgression({ peaks }: { peaks: ReturnType<typeof getPeakClimbing> }) {
  const [tier, setTier] = useState(0);
  const reduce = Boolean(useReducedMotion());
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = TIERS[tier];
  const alts = current.peaks.map((p) => p.alt);
  const range =
    alts.length > 1 ? `${fmtAlt(Math.min(...alts))} – ${fmtAlt(Math.max(...alts))}` : fmtAlt(alts[0]);

  const peakHref = (slug: string) => {
    const found = peaks.find((p) => p.slug === slug);
    return found ? `/${found.routeBase}/${found.slug}` : `/expeditions/${slug}`;
  };

  const onTabKey = (e: ReactKeyboardEvent) => {
    let next = tier;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (tier + 1) % TIERS.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (tier + TIERS.length - 1) % TIERS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TIERS.length - 1;
    else return;
    e.preventDefault();
    setTier(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="progression-heading" className="border-b border-[#D6E0E6] bg-[#F4F7F9]">
      <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-24">
        <Reveal>
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                Technical progression matrix
              </p>
              <h2
                id="progression-heading"
                className="mt-4 font-serif text-[36px] leading-[1.04] tracking-[-0.03em] text-[#142430] sm:text-[44px]"
              >
                Three tiers to the high Himalaya
              </h2>
              <p className="mt-4 max-w-xl text-[16px] leading-8 text-[#5F6F79]">
                Choose a tier, or tap any peak on the altitude ladder, to see the skills it builds and what comes next.
              </p>
            </div>
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-[#D6E0E6] bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#526C7D] lg:self-auto">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              {pad(tier + 1)} / {pad(TIERS.length)}
            </p>
          </div>

          {/* Altitude ladder */}
          <div className="mt-12 overflow-x-auto rounded-[28px] border border-[#D6E0E6] bg-white p-5 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] [scrollbar-width:none] sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                Altitude ladder
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[#71818B]">
                {fmtAlt(MIN_ALT)} → {fmtAlt(MAX_ALT)}
              </p>
            </div>

            <div className="min-w-[700px]">
              <div className="relative mt-4 h-[170px]">
                <div className="absolute inset-x-[4%] top-1/2 h-px bg-[#D6E0E6]" aria-hidden="true" />

                {/* Tier bands */}
                {TIERS.map((t, i) => {
                  const bandAlts = t.peaks.map((p) => p.alt);
                  const lo = xPct(Math.min(...bandAlts));
                  const hi = xPct(Math.max(...bandAlts));
                  const active = i === tier;
                  return (
                    <span
                      key={t.id}
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-full border transition-all duration-500 ${
                        active ? 'border-[#29495D]/40 bg-[#29495D]/10' : 'border-transparent bg-[#EEF3F6]'
                      }`}
                      style={{ left: `${lo - 1.8}%`, width: `${hi - lo + 3.6}%` }}
                    />
                  );
                })}

                {/* Peak dots */}
                {ALL_PEAKS.map((p, i) => {
                  const above = i % 2 === 0;
                  const active = p.tierIndex === tier;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setTier(p.tierIndex)}
                      aria-label={`${p.name}, ${fmtAlt(p.alt)}. Show Tier ${TIERS[p.tierIndex].id}`}
                      aria-pressed={active}
                      className="group absolute top-1/2 z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      style={{ left: `${xPct(p.alt)}%` }}
                    >
                      <span
                        className={`block rounded-full border-2 transition-all duration-300 group-hover:scale-125 ${
                          active
                            ? 'h-4 w-4 border-[#152B38] bg-[#152B38] ring-4 ring-[#607E91]/25'
                            : 'h-3 w-3 border-[#9FB4C1] bg-white'
                        }`}
                      />
                      <span
                        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center transition-opacity duration-300 ${
                          above ? 'bottom-full mb-3' : 'top-full mt-3'
                        } ${active ? 'opacity-100' : 'opacity-55 group-hover:opacity-100'}`}
                      >
                        <span className="block font-serif text-[15px] leading-tight text-[#142430]">{p.name}</span>
                        <span className="mt-0.5 block font-mono text-[11px] tabular-nums text-[#697983]">
                          {fmtAlt(p.alt)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Axis */}
              <div className="relative h-5 border-t border-[#E3ECF1]" aria-hidden="true">
                {AXIS_TICKS.map((t) => (
                  <span
                    key={t}
                    className="absolute top-1.5 -translate-x-1/2 font-mono text-[10px] tabular-nums text-[#83929B]"
                    style={{ left: `${xPct(t)}%` }}
                  >
                    {fmtAlt(t)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Selector + detail */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr] lg:gap-8">
            {/* Tier selector */}
            <div role="tablist" aria-label="Technical tiers" aria-orientation="vertical" onKeyDown={onTabKey} className="space-y-3 lg:self-start">
              {TIERS.map((t, i) => {
                const active = i === tier;
                const tAlts = t.peaks.map((p) => p.alt);
                const tRange =
                  tAlts.length > 1 ? `${fmtAlt(Math.min(...tAlts))} – ${fmtAlt(Math.max(...tAlts))}` : fmtAlt(tAlts[0]);
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tier-tab-${i}`}
                    aria-selected={active}
                    aria-controls="tier-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setTier(i)}
                    className={`group relative flex w-full items-start gap-5 overflow-hidden rounded-[24px] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 sm:p-6 ${
                      active
                        ? 'border-[#152B38] bg-[#152B38] text-white shadow-[0_26px_60px_-34px_rgba(10,31,44,0.75)]'
                        : 'border-[#D6E0E6] bg-white text-[#142430] hover:-translate-y-0.5 hover:border-[#9FB4C1] hover:shadow-[0_22px_50px_-38px_rgba(10,31,44,0.5)]'
                    }`}
                  >
                    {active && (
                      <span
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(143,176,196,0.3),transparent_55%)]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative font-serif text-[44px] leading-none transition-colors ${
                        active ? 'text-white' : 'text-[#C3D1D9] group-hover:text-[#29495D]'
                      }`}
                    >
                      {t.id}
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span
                        className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          active ? 'text-[#9FBBCB]' : 'text-[#526C7D]'
                        }`}
                      >
                        {t.grade}
                      </span>
                      <span className="mt-1.5 block font-serif text-[21px] leading-snug tracking-[-0.01em]">{t.title}</span>
                      <span
                        className={`mt-3 inline-flex rounded-full px-3 py-1 font-mono text-[11px] tabular-nums ${
                          active ? 'bg-white/15 text-white/90' : 'bg-[#EEF3F6] text-[#526C7D]'
                        }`}
                      >
                        {tRange}
                      </span>
                    </span>
                    <ArrowRight
                      className={`relative mt-1 h-5 w-5 shrink-0 transition-all duration-300 ${
                        active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div
              role="tabpanel"
              id="tier-panel"
              aria-labelledby={`tier-tab-${tier}`}
              className="relative overflow-hidden rounded-[28px] border border-[#D6E0E6] bg-white shadow-[0_30px_70px_-46px_rgba(10,31,44,0.55)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#29495D] via-[#8FB0C4] to-transparent" aria-hidden="true" />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  className="p-6 sm:p-9"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                    {current.kicker}
                  </p>
                  <h3 className="mt-3 font-serif text-[30px] leading-[1.08] tracking-[-0.025em] text-[#142430] sm:text-[38px]">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-[16px] leading-8 text-[#5F6F79]">{current.blurb}</p>

                  {/* Quick stats */}
                  <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { icon: TrendingUp, label: 'Altitude range', value: range },
                      { icon: Mountain, label: 'Peaks in tier', value: `${current.peaks.length}` },
                      { icon: Gauge, label: 'Technical grade', value: current.grade },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-start gap-3 rounded-2xl border border-[#E3ECF1] bg-[#F4F7F9] p-4">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#29495D]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71818B]">{label}</dt>
                          <dd className="mt-1 text-[14px] font-semibold leading-snug text-[#172A36]">{value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>

                  {/* Skills */}
                  <div className="mt-9">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                      What you will practise
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {current.skills.map((skill, i) => (
                        <li key={skill} className="flex gap-3 rounded-2xl border border-[#E3ECF1] bg-white p-4">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#29495D] text-white">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="text-[14px] leading-6 text-[#172A36]">
                            <span className="mr-1.5 font-mono text-[11px] text-[#83929B]">{pad(i + 1)}</span>
                            {skill}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[13px] text-[#697983]">
                      <span className="font-semibold text-[#29495D]">Best suited to:</span> {current.bestFor}
                    </p>
                  </div>

                  {/* Peaks */}
                  <div className="mt-9">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                      Peaks in this tier
                    </p>
                    <ul className="mt-4 divide-y divide-[#E3ECF1] overflow-hidden rounded-[22px] border border-[#E3ECF1]">
                      {current.peaks.map((peak) => {
                        const pct = Math.max(6, ((peak.alt - MIN_ALT) / (MAX_ALT - MIN_ALT)) * 100);
                        return (
                          <li key={peak.slug}>
                            <Link
                              to={peakHref(peak.slug)}
                              className="group/peak flex items-center gap-4 bg-white px-5 py-4 transition-colors hover:bg-[#F4F7F9] focus-visible:bg-[#F4F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#607E91]"
                            >
                              <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                  <span className="font-serif text-[20px] leading-tight text-[#142430]">{peak.name}</span>
                                  <span className="font-mono text-[12px] tabular-nums text-[#526C7D]">{fmtAlt(peak.alt)}</span>
                                  {peak.requiresExperience && (
                                    <span
                                      title="Prior experience on steep alpine snow or UIAA Grade III rock is required before application approval."
                                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D4DC] bg-[#EEF3F6] px-2.5 py-1 text-[11px] font-semibold text-[#29495D]"
                                    >
                                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                                      Experience required
                                    </span>
                                  )}
                                </span>
                                <span className="mt-3 block h-1.5 w-full overflow-hidden rounded-full bg-[#E3ECF1]" aria-hidden="true">
                                  <span
                                    className="block h-full rounded-full bg-[#29495D] transition-[width] duration-700"
                                    style={{ width: `${pct}%` }}
                                  />
                                </span>
                              </span>
                              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#C7D4DC] text-[#29495D] transition-all group-hover/peak:border-[#152B38] group-hover/peak:bg-[#152B38] group-hover/peak:text-white">
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Tier navigation */}
                  <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3ECF1] pt-6">
                    <button
                      type="button"
                      onClick={() => setTier((t) => Math.max(0, t - 1))}
                      disabled={tier === 0}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-5 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Previous tier
                    </button>
                    <button
                      type="button"
                      onClick={() => setTier((t) => Math.min(TIERS.length - 1, t + 1))}
                      disabled={tier === TIERS.length - 1}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#152B38] px-5 text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
                    >
                      {tier < TIERS.length - 1 ? `Next: Tier ${TIERS[tier + 1].id}` : 'Highest tier'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export function PeakClimbingPage() {
  const peaks = getPeakClimbing();

  return (
    <div className="bg-white">
      <PortfolioHero
        kicker="Technical Alpine Progression"
        title="6,000m – 7,000m Peak Climbing"
        description="From foundational glaciated summits like Island Peak and Mera Peak to technical mixed granite ridges on Ama Dablam and 7,000m proving grounds on Himlung Himal and Baruntse."
        imageKey="amaDablam"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Expeditions', to: '/expeditions' },
          { label: 'Peak Climbing' },
        ]}
        stats={[{ value: peaks.length, label: 'Climbing objectives' }, { value: '6,000–7,000m', label: 'Altitude range' }, { value: '3 tiers', label: 'Technical progression' }]}
      />

      {/* Technical Progression Matrix */}
      <TechnicalProgression peaks={peaks} />

      {/* Peak Cards */}
      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <Reveal>
            <h2 className="font-serif text-[34px] text-[#171A18]">Nepalese Climbing Destinations</h2>
          </Reveal>
          <RevealStagger className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {peaks.map((peak) => (
              <RevealItem key={peak.slug}>
                <ExpeditionCard expedition={peak} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Prerequisites & Technical Skills Note */}
      <section className="bg-alpine-surface">
        <Reveal className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[30px] text-[#171A18]">Technical Requirements &amp; Pre-Climb Clinics</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#747A75]">
              Every 6,000m and 7,000m departure includes dedicated Base Camp refresher sessions covering fixed-line ascender/descender transitions, anchor clipping, crampon footwork on mixed stone, and crevasse safety. For Ama Dablam and Baruntse, prior experience on steep alpine snow or UIAA Grade III rock is required prior to application approval.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-4 lg:col-span-5 lg:items-end">
            <Link
              to="/training"
              className="inline-flex items-center justify-center border border-[#171A18] bg-white px-6 py-3 text-[13px] font-medium text-[#171A18] hover:bg-[#171A18] hover:text-white transition-colors"
            >
              Read Training &amp; Preparation Guide
            </Link>
            <Link
              to="/enquire"
              className="inline-flex items-center justify-center bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#536B5B] transition-colors"
            >
              Consult With a Technical Guide
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}