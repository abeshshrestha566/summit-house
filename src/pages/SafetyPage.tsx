import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CloudSun, HeartPulse, Leaf, LifeBuoy, Radio, Route, ShieldCheck, ThermometerSnowflake, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { IMAGES } from '../data/images';

const SAFETY_PILLARS = [
  { id: 'route', icon: ShieldCheck, label: 'Route control', title: 'High-Altitude Safety Protocols', body: 'Fixed-line inspections before team progression, redundant anchor clipping, conservative summit-night turnaround times, and verified harness and ascender competency.' },
  { id: 'acclimatisation', icon: ThermometerSnowflake, label: 'Acclimatisation', title: 'Staged Acclimatization', body: 'Conservative ascent rates above 3,000m, dedicated rest days, daily pulse-oximetry checks, and Lake Louise screening to identify symptoms early.' },
  { id: 'rescue', icon: Radio, label: 'Emergency response', title: 'Rescue & Evacuation', body: 'Pre-coordinated helicopter dispatch from key mountain hubs, verified rescue insurance, satellite tracking, and direct Kathmandu operations support.' },
  { id: 'medical', icon: HeartPulse, label: 'Medical systems', title: 'Oxygen & Medical Redundancy', body: 'Pre-tested regulators, dual masks, staged high-flow cylinders, portable hyperbaric chambers, and dedicated emergency medical reserves.' },
  { id: 'weather', icon: CloudSun, label: 'Forecasting', title: 'Meteorological Monitoring', body: 'Professional wind, jet-stream, precipitation, and temperature briefings delivered directly to expedition leaders through redundant communications.' },
  { id: 'leadership', icon: Route, label: 'Field leadership', title: 'Guide Ratios & Decision Making', body: 'Experienced Nepalese leaders retain authority over pace, rotations, weather holds, and turnaround decisions throughout the expedition.' },
  { id: 'environment', icon: Leaf, label: 'Mountain care', title: 'Environmental Responsibility', body: 'Cargo logging, verified waste carry-down, low-impact base-camp systems, and practical reduction of single-use materials on the trail.' },
  { id: 'crew', icon: Users, label: 'Crew welfare', title: 'Fair Treatment of Mountain Staff', body: 'Transparent contracts, load limits, technical equipment, comprehensive insurance, fair summit bonuses, and dignified working conditions.' },
];

// Each hotspot on the photo points at one protocol card.
const GEAR_CALLOUTS = [
  { id: 'call-o2', label: 'Oxygen Mask & Regulator', linkedId: 'medical', x: 14, y: 16 },
  { id: 'call-vhf', label: 'VHF Radio', linkedId: 'weather', x: 12, y: 32 },
  { id: 'call-sat', label: 'Satellite Device', linkedId: 'rescue', x: 66, y: 44 },
  { id: 'call-oximeter', label: 'Pulse Oximeter', linkedId: 'acclimatisation', x: 12, y: 58 },
  { id: 'call-harness', label: 'Harness & Ascender', linkedId: 'route', x: 66, y: 68 },
  { id: 'call-crampons', label: 'Crampons', linkedId: 'leadership', x: 12, y: 82 },
];

const OPERATIONAL_PROTOCOLS = [
  { icon: Radio, title: 'Communications', body: 'The expedition communication plan should identify the devices carried by the team, scheduled check-ins, emergency channels and the base-camp contact. Confirm route coverage and contingencies in the briefing.' },
  { icon: HeartPulse, title: 'Medical response', body: 'Discuss medical support, health monitoring, symptom reporting and descent decisions before departure. Share relevant medical information confidentially with the expedition lead and seek personal advice from a qualified clinician.' },
  { icon: CloudSun, title: 'Weather & route', body: 'Leaders review forecasts, route conditions, timing and available resources before committing to an ascent. Conditions can change quickly; plans are revisited when new information arrives.' },
  { icon: LifeBuoy, title: 'Evacuation coordination', body: 'If an evacuation is considered, the team coordinates location, communication, weather, access and receiving care. Helicopter availability and operating limits depend on conditions and local response.' },
];

export function SafetyPage() {
  const heroImage = IMAGES.safetyInspectionHero;
  const plateImage = IMAGES.everestDawn;
  const prepImage = IMAGES.baseCamp;
  const [highlighted, setHighlighted] = useState<string | null>(null);

  return (
    <div className="bg-[#F4F6F7] text-[#15212A]">
      {/* Hero (unchanged) */}
      <section className="relative overflow-hidden border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] bg-[radial-gradient(circle_at_18%_30%,rgba(204,219,228,0.65),transparent_58%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:py-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2.5 text-[13px] font-medium text-[#617482]">
              <Link to="/" className="transition-colors hover:text-[#142B38]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#1E3441]">Safety &amp; Responsibility</span>
            </nav>
            <p className="inline-flex rounded-full border border-[#C8D5DD] bg-white/80 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#526C7D] shadow-[0_8px_24px_-20px_rgba(15,42,58,0.5)]">
              Safety &amp; Responsibility
            </p>
            <h1 className="mt-5 max-w-[650px] font-serif text-[48px] leading-[0.98] tracking-[-0.04em] text-[#111C23] sm:text-[60px] lg:text-[70px]">
              Safety is a system, not a promise.
            </h1>
            <p className="mt-6 max-w-[570px] text-[17px] leading-8 text-[#566772]">
              Every expedition is built around measurable redundancy, conservative decisions, and direct responsibility for each climber and mountain worker.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#C9D5DC] pt-6">
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">24/7</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Kathmandu desk</p>
              </div>
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">1:1</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Sherpa support</p>
              </div>
              <div>
                <p className="font-serif text-[31px] leading-none text-[#172A36]">2×</p>
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Daily weather</p>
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
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D8E4EB]">Field operations</p>
                <p className="mt-3 font-serif text-[28px] leading-[1.08] text-white sm:text-[35px]">Decisions made close to the mountain</p>
              </div>
              <span className="shrink-0 rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md">
                High-altitude route
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Safety systems: annotated photo + protocol matrix */}
      <section aria-label="Safety systems and high-altitude protocols" className="bg-[#F4F6F7]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-20">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 border-b border-[#CBD7DE] pb-7 lg:flex-row lg:items-end">
            <div>
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />Safety systems
              </p>
              <h2 className="mt-3 font-serif text-[38px] leading-[1.02] tracking-[-0.03em] text-[#15212A] sm:text-[48px] lg:text-[54px]">
                The summit is optional.
                <span className="block text-[#536E80]">Returning safely is not.</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-7 text-[#697983]">
              Eight operating standards, rehearsed from Kathmandu to the summit ridge. Hover a piece of kit to see the protocol behind it.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: annotated plate */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-3 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#142630]">
                  <img
                    src={plateImage.src}
                    alt="Everest and Lhotse ridge at dawn, annotated with summit-day safety equipment"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-center saturate-[0.8] contrast-[1.05] brightness-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/65 via-transparent to-[#07131B]/15" aria-hidden="true" />

                  {GEAR_CALLOUTS.map((pin) => {
                    const isActive = highlighted === pin.linkedId;
                    const flip = pin.x > 50;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onMouseEnter={() => setHighlighted(pin.linkedId)}
                        onMouseLeave={() => setHighlighted(null)}
                        onFocus={() => setHighlighted(pin.linkedId)}
                        onBlur={() => setHighlighted(null)}
                        onClick={() => setHighlighted(isActive ? null : pin.linkedId)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`group absolute z-10 flex cursor-pointer items-center gap-1.5 -translate-y-1/2 focus-visible:outline-none ${flip ? '-translate-x-full flex-row-reverse' : ''}`}
                      >
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full border border-white/90 transition-transform duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#607E91] group-focus-visible:ring-offset-2 ${
                            isActive ? 'scale-125 bg-[#D8E4EB]' : 'bg-[#29495D] group-hover:scale-125'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={`h-px w-5 shrink-0 transition-colors ${isActive ? 'bg-white' : 'bg-white/60 group-hover:bg-white'}`} aria-hidden="true" />
                        <span
                          className={`rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                            isActive
                              ? 'border-[#152B38] bg-[#152B38] text-white'
                              : 'border-[#D6E0E6] bg-white/95 text-[#15212A] group-hover:border-[#607E91]'
                          }`}
                        >
                          {pin.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 px-1.5 pb-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#71818B]">
                  Fig. 01 / Summit-day configuration, South Col route
                </p>
              </div>
            </Reveal>

            {/* Right: protocol matrix */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-[#D6E0E6] shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] sm:grid-cols-2">
                {SAFETY_PILLARS.map((item) => {
                  const Icon = item.icon;
                  const isHighlighted = highlighted === item.id;
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setHighlighted(item.id)}
                      onMouseLeave={() => setHighlighted(null)}
                      className={`p-6 transition-colors sm:p-7 ${isHighlighted ? 'bg-[#EAF0F4]' : 'bg-white hover:bg-[#F4F7F9]'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${isHighlighted ? 'border-[#29495D] bg-[#29495D] text-white' : 'border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D]'}`}>
                          <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <p className="font-mono text-[11px] font-semibold tracking-[0.17em] uppercase text-[#526C7D]">{item.label}</p>
                      </div>
                      <h3 className="mt-4 font-serif text-[24px] leading-[1.12] tracking-[-0.015em] text-[#15212A]">{item.title}</h3>
                      <p className="mt-3 text-[14px] leading-7 text-[#697983]">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operational protocols */}
      <section aria-label="Operational protocols" className="border-y border-[#D6E0E6] bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-20">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Operational protocols</p>
              <h2 className="mt-3 font-serif text-[38px] leading-[1.04] tracking-[-0.03em] text-[#15212A] sm:text-[48px]">
                Know the plan.
                <span className="block text-[#536E80]">Know who to call.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="divide-y divide-[#D6E0E6] overflow-hidden rounded-[24px] border border-[#D6E0E6] bg-white shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]">
              {OPERATIONAL_PROTOCOLS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group flex gap-5 p-6 transition-colors hover:bg-[#F4F7F9] sm:p-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D] transition-colors group-hover:border-[#29495D] group-hover:bg-[#29495D] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[26px] leading-[1.1] tracking-[-0.015em] text-[#15212A]">{item.title}</h3>
                      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#697983]">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Before you travel */}
      <section aria-label="Before you travel" className="border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-20">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Before you travel</p>
            <h2 className="mt-3 font-serif text-[38px] leading-[1.04] tracking-[-0.03em] text-[#15212A] sm:text-[48px]">
              Check your cover
              <span className="block text-[#536E80]">and your contacts.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="space-y-5 border-l-2 border-[#C7D4DC] pl-6 sm:pl-8">
              <p className="text-[16px] leading-8 text-[#566772]">
                Arrange insurance that explicitly covers your activity and planned maximum altitude, including emergency evacuation and medical care. Read exclusions, limits, rescue conditions and repatriation terms with your insurer. Requirements vary by route and policy.
              </p>
              <p className="text-[16px] leading-8 text-[#566772]">
                Keep policy details and emergency contacts accessible offline. Confirm the expedition’s communication, medical and response arrangements in the current itinerary before departure.
              </p>
              <Link
                to="/faq"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-7 text-[14px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
              >
                Read insurance FAQs
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Preparation */}
      <section aria-label="Prepare before you arrive" className="bg-[#F4F6F7]">
        <div className="mx-auto max-w-[1360px] px-6 pb-12 pt-12 lg:px-10 lg:pb-20 lg:pt-20">
          <div className="relative overflow-hidden rounded-[28px] bg-[#152B38] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)]">
            <img
              src={prepImage.src}
              alt={prepImage.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.8]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#0B1F2B]/70" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/60 via-transparent to-[#07131B]/30" aria-hidden="true" />

            <Reveal className="relative z-10 mx-auto max-w-2xl px-7 py-14 text-center sm:px-12 sm:py-20">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A9BFCD]">Prepare before you arrive</p>
              <h2 className="mt-4 font-serif text-[36px] leading-[1.04] tracking-[-0.03em] text-white sm:text-[48px]">
                Readiness is your
                <span className="block text-[#A9BFCD]">first layer of safety.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[16px] leading-8 text-[#C9D8E1]">
                Well-conditioned climbers preserve energy, coordination, and thermal margin when the route becomes difficult.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  to="/training"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
                >
                  Explore training
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
                >
                  Read safety FAQs
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
