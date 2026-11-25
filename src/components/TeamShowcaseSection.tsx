import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/editorial';
import { IMAGES, type ImageKey } from '../data/images';
import { Reveal } from './Reveal';

interface LeaderDisplayMeta {
  title: string;
  roleLabel: string;
  sector: string;
  credentialTag: string;
  image: ImageKey;
  objectPosition: string;
}

const LEADER_DISPLAY_META: Record<string, LeaderDisplayMeta> = {
  'founder-1': {
    title: 'Director of Mountaineering',
    roleLabel: 'Co-Founder · High-Altitude Operations',
    sector: 'Khumbu & 8,000m Strategy',
    credentialTag: 'IFMGA / NMA Senior Instructor',
    image: 'sherpaRidge',
    objectPosition: '50% 35%',
  },
  'founder-2': {
    title: 'Managing Partner, Operations',
    roleLabel: 'Co-Founder · Aviation & Logistics',
    sector: 'Kathmandu & Base Camp Ops',
    credentialTag: 'Hyperbaric & Heli Dispatch',
    image: 'baseCamp',
    objectPosition: '52% 48%',
  },
  'leader-1': {
    title: 'Senior Lead Climbing Sirdar',
    roleLabel: '8,000m Expedition Leader',
    sector: 'Everest & Manaslu Corridor',
    credentialTag: 'NMA Certified · Wilderness First Responder',
    image: 'manasluMassif',
    objectPosition: '50% 42%',
  },
  'guide-1': {
    title: 'Senior Alpine Technical Guide',
    roleLabel: 'Technical Peak Lead',
    sector: 'Ama Dablam & 7,000m Ridges',
    credentialTag: 'UIAA Rock & Mixed Ice Specialist',
    image: 'amaDablam',
    objectPosition: '50% 38%',
  },
};

export function TeamShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const featuredLeaders = TEAM_MEMBERS.slice(0, 4);
  const [activeId, setActiveId] = useState<string>(featuredLeaders[0]?.id ?? 'founder-1');

  const activeMember =
    featuredLeaders.find((m) => m.id === activeId) ?? featuredLeaders[0];
  const activeMeta =
    LEADER_DISPLAY_META[activeMember?.id ?? 'founder-1'] ??
    LEADER_DISPLAY_META['founder-1'];
  const activeImage = IMAGES[activeMeta.image];

  return (
    <section
      id="the-team"
      aria-label="Expedition Leadership Roster"
      className="relative overflow-hidden border-b border-[#E8EAE6] bg-white bg-glacial-mist text-[#171A18]"
    >
      {/* Layered Topographic, Ridge & Blended Monochrome Alpine Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeMember?.id}
            src={activeImage.src}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            style={{ objectPosition: activeMeta.objectPosition }}
            initial={shouldReduceMotion ? { opacity: 0.14 } : { opacity: 0.04, scale: 1.03 }}
            animate={{ opacity: 0.16, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.04 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover grayscale contrast-115"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-28">
        {/* Editorial Section Header */}
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">
              The Team
            </p>
            <h2 className="mt-3 font-serif text-[38px] leading-[1.03] tracking-[-0.025em] text-[#171A18] sm:text-[46px] lg:text-[52px]">
              You Climb With the People Who Decide
            </h2>
            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#747A75] sm:text-[15px]">
              Every departure is directed on-mountain by veteran Nepalese mountaineers and government-licensed high-altitude Sirdars, backed 24/7 by our Lazimpat desk.
            </p>
          </div>

          <Link
            to="/team"
            className="group inline-flex items-center gap-2 rounded-full border border-[#D7DED7] bg-white/85 px-5 py-3 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#263A30] transition-all hover:border-[#536B5B] hover:bg-white whitespace-nowrap shrink-0"
          >
            <span>All Guides &amp; Sherpa Roster</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {/* Two-Column Interactive Selector & Leadership Dossier */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hairline-Separated Leadership Role Tabs */}
          <div
            role="tablist"
            aria-label="Expedition leadership roles"
            className="flex flex-col justify-center border-b border-[#E8EAE6] lg:col-span-6"
          >
            {featuredLeaders.map((member, idx) => {
              const meta = LEADER_DISPLAY_META[member.id] ?? {
                title: member.name,
                roleLabel: member.role,
                sector: member.origin,
                credentialTag: member.department,
                image: member.image,
                objectPosition: '50% 40%',
              };
              const isSelected = member.id === activeMember?.id;

              return (
                <button
                  key={member.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(member.id)}
                  onMouseEnter={() => setActiveId(member.id)}
                  className={`group relative flex w-full flex-col justify-between gap-2 border-t border-[#E8EAE6] px-4 py-5 text-left transition-colors duration-200 sm:flex-row sm:items-center sm:px-5 sm:py-6 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#536B5B] ${
                    isSelected
                      ? 'bg-[#F7F8F6]'
                      : 'bg-transparent hover:bg-[#F7F8F6]/70'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="team-objective-rule"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#536B5B]"
                    />
                  )}

                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        isSelected ? 'text-[#536B5B]' : 'text-[#747A75]/70'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-serif text-[26px] leading-tight transition-colors duration-200 sm:text-[31px] ${
                        isSelected
                          ? 'text-[#171A18]'
                          : 'text-[#171A18]/50 group-hover:text-[#171A18]/85'
                      }`}
                    >
                      {meta.title}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10.5px] tracking-[0.14em] uppercase transition-colors duration-200 sm:text-right shrink-0 ${
                      isSelected
                        ? 'font-medium text-[#536B5B]'
                        : 'text-[#747A75] group-hover:text-[#171A18]'
                    }`}
                  >
                    {meta.sector}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Matted Alpine Surface Leadership Dossier */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DDE2DC] bg-white/95 p-5 shadow-[0_24px_55px_-40px_rgba(23,26,24,0.38)] sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMember?.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Gallery-Matted Portrait Frame */}
                    <div className="relative overflow-hidden rounded-xl bg-[#171A18] shadow-sm">
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171A18]">
                        <img
                          src={activeImage.src}
                          alt={activeImage.alt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          style={{ objectPosition: activeMeta.objectPosition }}
                          className="h-full w-full object-cover transition-transform duration-500"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/65 via-[#171A18]/15 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
                          <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#B5A58B]">
                            {activeMember?.department} · {activeMember?.origin}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">
                        {activeMeta.roleLabel}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[28px] leading-tight text-[#171A18]">
                        {activeMeta.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                        {activeMember?.bio}
                      </p>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E8EAE6] pt-4 sm:grid-cols-2">
                      <div className="rounded-lg border border-[#E8EAE6] bg-[#F7F8F6] px-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#747A75]">
                          Primary Sector
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium text-[#171A18]">
                          {activeMeta.sector}
                        </dd>
                      </div>
                      <div className="rounded-lg border border-[#E8EAE6] bg-[#F7F8F6] px-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#747A75]">
                          Credential Standard
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium text-[#171A18]">
                          {activeMeta.credentialTag}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAE6] pt-4">
                    <Link
                      to="/team"
                      className="inline-flex items-center gap-2 rounded-full bg-[#263A30] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B] whitespace-nowrap shrink-0"
                    >
                      <span>View Profile &amp; Full Roster</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      to="/enquire"
                      className="font-mono text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#536B5B] transition-colors hover:text-[#171A18] whitespace-nowrap shrink-0"
                    >
                      Request Guide Dossier
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[12px] text-[#747A75]">
          Named guide biographies, IFMGA/NMA certification numbers, and 1:1 Climbing Sherpa assignments are issued 30 days ahead of Kathmandu departure.
        </p>
      </div>
    </section>
  );
}
