import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Check, ClipboardCheck, Info, Mountain } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { IMAGES } from '../data/images';

const PREPARATION_STEPS = [
  { icon: Activity, kicker: 'Build capacity', title: 'Train for long days and steady effort.', body: 'Develop aerobic fitness, leg strength, balance and the ability to move comfortably with a pack. Progress gradually and plan recovery as part of training.' },
  { icon: Mountain, kicker: 'Develop mountain skills', title: 'Practise before you need it.', body: 'Depending on your route, preparation may include crampon movement, ice-axe use, rope systems, glacier travel and equipment familiarisation.' },
  { icon: ClipboardCheck, kicker: 'Before departure', title: 'Make a clear plan with your team.', body: 'Allow time to review equipment, travel arrangements, insurance requirements and any questions about altitude. Seek advice from a qualified medical professional for health decisions.' },
];

const BENCHMARK_TIERS = [
  {
    id: 'trekking',
    name: 'Himalayan trekking',
    range: '4,100m – 5,545m',
    specs: [
      { label: 'Daily effort', value: '5–8 hours of hiking, across consecutive days' },
      { label: 'Load', value: '6–8kg daypack' },
      { label: 'Terrain', value: 'Stone steps' },
      { label: 'Technical skills', value: 'No technical rope skills required' },
    ],
  },
  {
    id: 'alpine',
    name: 'Alpine peaks',
    range: '6,000m – 7,000m',
    specs: [
      { label: 'Summit day', value: 'Sustained 8–12 hour endurance' },
      { label: 'Load', value: '10–14kg' },
      { label: 'Equipment', value: 'Comfortable in crampons and mountaineering boots' },
      { label: 'Rope skills', value: 'Smooth ascender and rappel control' },
      { label: 'Example peaks', value: 'Ama Dablam, Baruntse' },
    ],
  },
  {
    id: 'eight-thousand',
    name: '8,000m expeditions',
    range: '8,000m peaks',
    specs: [
      { label: 'Prior experience', value: 'Verified ascent of 6,500m–7,000m+ peaks' },
      { label: 'Camp resilience', value: 'Deep multi-day cold-weather camp resilience' },
      { label: 'Medical', value: 'Pre-expedition medical clearance' },
    ],
  },
];

export function TrainingPage() {
  const heroImage = IMAGES.trainingPracticeHero;
  const ctaImage = IMAGES.amaDablam;
  const [tierIndex, setTierIndex] = useState(0);
  const activeTier = BENCHMARK_TIERS[tierIndex];
  const nextTier = BENCHMARK_TIERS[tierIndex + 1];

  const handleTierKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = BENCHMARK_TIERS.length;
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % total;
    else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total;
    else return;
    event.preventDefault();
    setTierIndex(next);
    document.getElementById(`tier-tab-${BENCHMARK_TIERS[next].id}`)?.focus();
  };

  return (
    <div className="bg-white">
      {/* Hero — matches Safety page hero */}
      <section className="relative overflow-hidden border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] bg-[radial-gradient(circle_at_18%_30%,rgba(204,219,228,0.65),transparent_58%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:py-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2.5 text-[13px] font-medium text-[#617482]">
              <Link to="/" className="transition-colors hover:text-[#142B38]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#1E3441]">Training &amp; Preparation</span>
            </nav>
            <p className="inline-flex rounded-full border border-[#C8D5DD] bg-white/80 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#526C7D] shadow-[0_8px_24px_-20px_rgba(15,42,58,0.5)]">
              Pre-Expedition Conditioning
            </p>
            <h1 className="mt-5 max-w-[650px] font-serif text-[48px] leading-[0.98] tracking-[-0.04em] text-[#111C23] sm:text-[60px] lg:text-[70px]">
              Training &amp; Preparation
            </h1>
            <p className="mt-6 max-w-[570px] text-[17px] leading-8 text-[#566772]">
              Building durable aerobic endurance, cold-weather technical fluency, and high-altitude physiological resilience months before landing in Kathmandu.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#C9D5DC] pt-6">
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">24 wks</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Lead time</p>
              </div>
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">3</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Benchmark tiers</p>
              </div>
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">1:1</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Video consultation</p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative min-h-[340px] overflow-hidden rounded-[22px] border border-white/80 bg-[#142630] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)] sm:min-h-[450px]"
          >
            <img src={heroImage.src} alt={heroImage.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/88 via-[#07131B]/8 to-[#0B2434]/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D8E4EB]">Pre-expedition conditioning</p>
                <p className="mt-3 font-serif text-[28px] leading-[1.08] text-white sm:text-[35px]">Built months before Kathmandu</p>
              </div>
              <span className="shrink-0 rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md">
                24 weeks out
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How to prepare */}
      <section aria-label="How to prepare" className="bg-[#F4F6F7]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-20">
          <Reveal>
            <div className="divide-y divide-[#D6E0E6] overflow-hidden rounded-[24px] border border-[#D6E0E6] bg-white shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]">
              {PREPARATION_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.kicker} className="group grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-[#F4F7F9] sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:p-10">
                    <div className="flex items-center gap-4 lg:col-span-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D] transition-colors group-hover:border-[#29495D] group-hover:bg-[#29495D] group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <p className="font-mono text-[11px] font-semibold tracking-[0.17em] uppercase text-[#526C7D]">{step.kicker}</p>
                    </div>
                    <h2 className="font-serif text-[28px] leading-[1.1] tracking-[-0.02em] text-[#15212A] sm:text-[32px] lg:col-span-4">{step.title}</h2>
                    <p className="text-[15px] leading-7 text-[#697983] lg:col-span-5">{step.body}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Objective benchmarks */}
      <section aria-label="Objective benchmarks" className="border-y border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-20">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 border-b border-[#CBD7DE] pb-7 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Objective benchmarks</p>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.05] tracking-[-0.03em] text-[#15212A] sm:text-[44px]">
                Fitness &amp; technical
                <span className="block text-[#536E80]">requirements by tier</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-7 text-[#697983]">Choose the kind of objective you are considering to see what we expect from you before departure.</p>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Tier selector + requirements */}
            <Reveal className="lg:col-span-7">
              <div role="tablist" aria-label="Expedition tier" className="grid grid-cols-1 gap-2 rounded-[20px] border border-[#D6E0E6] bg-white p-2 sm:grid-cols-3">
                {BENCHMARK_TIERS.map((tier, index) => {
                  const selected = index === tierIndex;
                  return (
                    <button
                      key={tier.id}
                      id={`tier-tab-${tier.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="tier-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setTierIndex(index)}
                      onKeyDown={(event) => handleTierKey(event, index)}
                      className={`rounded-2xl px-4 py-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${selected ? 'bg-[#29495D] text-white shadow-sm' : 'text-[#29495D] hover:bg-[#F4F7F9]'}`}
                    >
                      <span className="block text-[14px] font-semibold leading-5">{tier.name}</span>
                      <span className={`mt-1 block font-mono text-[11px] tracking-[0.06em] ${selected ? 'text-white/70' : 'text-[#71818B]'}`}>{tier.range}</span>
                    </button>
                  );
                })}
              </div>

              <div
                id="tier-panel"
                role="tabpanel"
                aria-labelledby={`tier-tab-${activeTier.id}`}
                className="mt-4 overflow-hidden rounded-[24px] border border-[#D6E0E6] bg-white shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6E0E6] px-6 py-6 sm:px-8">
                  <h3 className="font-serif text-[30px] leading-[1.08] tracking-[-0.02em] text-[#15212A]">{activeTier.name}</h3>
                  <span className="rounded-full border border-[#C7D4DC] bg-[#F4F7F9] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#526C7D]">{activeTier.range}</span>
                </div>

                <dl className="divide-y divide-[#E3EAEF]">
                  {activeTier.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-[170px_1fr] sm:gap-6 sm:px-8 sm:py-5">
                      <dt className="text-[13px] font-medium text-[#71818B]">{spec.label}</dt>
                      <dd className="text-[15px] leading-6 text-[#15212A]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-4 border-t border-[#D6E0E6] bg-[#F4F7F9] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <p className="flex items-start gap-2.5 text-[13px] leading-5 text-[#566772]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#526C7D]" strokeWidth={1.7} aria-hidden="true" />
                    <span>Benchmarks are a starting point. Your consultation turns them into a plan for your route.</span>
                  </p>
                  {nextTier && (
                    <button
                      type="button"
                      onClick={() => setTierIndex(tierIndex + 1)}
                      className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-[#29495D] transition-colors hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                    >
                      Next: {nextTier.name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Consultation */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-3 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]">
                <div className="overflow-hidden rounded-[16px] bg-[#142630]">
                  <MediaImage imageKey="sherpaRidge" aspectClassName="aspect-[16/10]" className="saturate-[0.9]" />
                </div>
                <div className="p-5 sm:p-7">
                  <h3 className="font-serif text-[28px] leading-[1.08] tracking-[-0.02em] text-[#15212A]">Pre-Expedition Consultations</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#697983]">
                    Every confirmed climber receives a one-on-one video review with our Kathmandu guiding lead covering:
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {[
                      'Itemized layering, boot warmth, and technical hardware audit',
                      'Realistic progression roadmap (e.g., Island Peak → Himlung → Manaslu)',
                      'Altitude acclimatization pacing and hydration targets',
                      'Mandatory evacuation insurance policy verification',
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-[15px] leading-6 text-[#29404F]">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section aria-label="Schedule a consultation" className="bg-[#F4F6F7]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-20">
          <Reveal className="relative overflow-hidden rounded-[28px] bg-[#152B38] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)]">
            <img
              src={ctaImage.src}
              alt={ctaImage.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.8]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#0B1F2B]/70" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/60 via-transparent to-[#07131B]/30" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-2xl px-7 py-14 text-center sm:px-12 sm:py-20">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A9BFCD]">Your next step</p>
              <h2 className="mt-4 font-serif text-[36px] leading-[1.04] tracking-[-0.03em] text-white sm:text-[48px]">
                Know where you stand
                <span className="block text-[#A9BFCD]">before you commit.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[16px] leading-8 text-[#C9D8E1]">
                Book a one-on-one video review with our Kathmandu guiding lead and turn these benchmarks into a realistic plan for your objective.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  to="/enquire"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
                >
                  Schedule a consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/safety"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
                >
                  Read our safety standards
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}