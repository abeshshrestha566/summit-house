import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/editorial';
import { IMAGES, type ImageKey } from '../data/images';
import { Reveal } from './Reveal';

interface LeaderDisplayMeta {
  role: string;
  sector: string;
  credential: string;
  image: ImageKey;
  objectPosition: string;
}

const LEADER_DISPLAY_META: Record<string, LeaderDisplayMeta> = {
  'founder-1': { role: 'Director of Mountaineering', sector: 'Khumbu & 8,000m strategy', credential: 'IFMGA / NMA senior instructor', image: 'sherpaRidge', objectPosition: '50% 35%' },
  'founder-2': { role: 'Managing Partner, Operations', sector: 'Kathmandu & base camp operations', credential: 'Hyperbaric & helicopter dispatch', image: 'baseCamp', objectPosition: '52% 48%' },
  'leader-1': { role: 'Senior Lead Climbing Sirdar', sector: 'Everest & Manaslu corridor', credential: 'NMA certified / wilderness first responder', image: 'manasluMassif', objectPosition: '50% 42%' },
  'guide-1': { role: 'Senior Alpine Technical Guide', sector: 'Ama Dablam & technical ridges', credential: 'UIAA rock & mixed-ice specialist', image: 'amaDablam', objectPosition: '50% 38%' },
};

export function TeamShowcaseSection() {
  const leaders = TEAM_MEMBERS.slice(0, 4).map((member) => ({
    id: member.id,
    meta: LEADER_DISPLAY_META[member.id] ?? LEADER_DISPLAY_META['founder-1'],
  }));
  const [activeIndex, setActiveIndex] = useState(0);

  if (leaders.length === 0) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = leaders.length;
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % total;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + total) % total;
    else return;
    event.preventDefault();
    setActiveIndex(next);
    document.getElementById(`team-select-${leaders[next].id}`)?.focus();
  };

  return (
    <section id="the-team" aria-labelledby="team-heading" className="relative overflow-hidden border-b border-[#E8EAE6] bg-[#F7F8F6] text-[#171A18]">
      <div className="mx-auto max-w-[1360px] px-4 py-12 min-[390px]:px-5 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
        {/* Header */}
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-[#526C7D]">Mountain leadership · Kathmandu based</p>
            <h2 id="team-heading" className="mt-4 font-serif text-[34px] font-normal leading-[1.02] tracking-[-0.03em] text-[#15212A] min-[390px]:text-[38px] sm:text-[48px] lg:text-[58px]">The team is the expedition.</h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#566772] sm:text-[17px]">Nepalese-led from route planning to the summit push. The same senior people who prepare your expedition are accountable for it on the mountain.</p>
          </div>
          <Link to="/team" className="group inline-flex shrink-0 items-center gap-4 border-b border-[#8FB0CA] pb-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#29495D] transition-colors hover:border-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-4">
            Meet the full team
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Expanding panels */}
        <Reveal delay={0.08} className="mt-10 border-t border-[#DCE1DC] pt-10">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[#697983] sm:text-[11px]">Senior leadership</p>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#87959E] sm:text-[11px]">Select a leader</p>
          </div>

          <div role="group" aria-label="Senior leadership" className="flex flex-col gap-2 lg:h-[580px] lg:flex-row lg:gap-3">
            {leaders.map((leader, index) => {
              const isActive = index === activeIndex;
              const image = IMAGES[leader.meta.image];
              const number = String(index + 1).padStart(2, '0');
              return (
                <div
                  key={leader.id}
                  className={`relative overflow-hidden rounded-[20px] bg-[#142630] transition-[flex-grow,height] duration-500 ease-out motion-reduce:transition-none lg:h-auto lg:min-w-0 lg:basis-0 ${
                    isActive ? 'h-[440px] lg:grow-[4]' : 'h-[88px] lg:grow-[1]'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={isActive ? image.alt : ''}
                    aria-hidden={!isActive}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    style={{ objectPosition: leader.meta.objectPosition }}
                    className="absolute inset-y-0 left-1/2 h-full w-full max-w-none -translate-x-1/2 object-cover saturate-[0.9] lg:w-[780px]"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 transition-colors duration-500 motion-reduce:transition-none ${isActive ? 'bg-[#07131B]/5' : 'bg-[#07131B]/45'}`}
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/85 via-[#07131B]/10 to-transparent" aria-hidden="true" />

                  {/* Full-panel select button */}
                  <button
                    id={`team-select-${leader.id}`}
                    type="button"
                    aria-label={`${leader.meta.role}, ${leader.meta.sector}`}
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                  />

                  {/* Collapsed label */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[88px] items-center gap-4 px-5 transition-opacity duration-300 motion-reduce:transition-none lg:inset-y-0 lg:h-auto lg:flex-col lg:justify-between lg:px-0 lg:py-5 ${
                      isActive ? 'opacity-0' : 'opacity-100 delay-200'
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-white/10 font-mono text-[10px] tabular-nums tracking-[0.1em] text-white backdrop-blur-sm lg:mt-0">{number}</span>
                    <span className="font-serif text-[20px] leading-[1.1] text-white lg:rotate-180 lg:text-[22px] lg:[writing-mode:vertical-rl]">{leader.meta.role}</span>
                  </div>

                  {/* Expanded details */}
                  <div
                    aria-hidden={!isActive}
                    className={`pointer-events-none absolute inset-x-3 bottom-3 z-20 transition-opacity duration-300 motion-reduce:transition-none lg:inset-x-auto lg:left-4 lg:bottom-4 lg:w-[520px] ${
                      isActive ? 'opacity-100 delay-200' : 'opacity-0'
                    }`}
                  >
                    <div className="rounded-2xl border border-white/20 bg-[#07131B]/45 p-5 backdrop-blur-md sm:p-6">
                      <p className="flex items-center gap-3 font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/75">
                        <span className="tabular-nums text-white">{number} / {String(leaders.length).padStart(2, '0')}</span>
                        <span className="h-px w-5 bg-white/40" aria-hidden="true" />
                        <span className="truncate">{leader.meta.sector}</span>
                      </p>
                      <h3 className="mt-2.5 font-serif text-[28px] leading-[1.06] tracking-[-0.02em] text-white sm:text-[34px]">{leader.meta.role}</h3>
                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12px] leading-4 text-white/90">
                          {leader.meta.credential}
                        </p>
                        <Link
                          to={`/team/${leader.id}`}
                          tabIndex={isActive ? 0 : -1}
                          className="group/link pointer-events-auto inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-[12px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#142630]"
                        >
                          View profile
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Dossier line */}
        <Reveal className="mt-8 flex flex-col gap-4 border-t border-[#DCE1DC] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[14px] leading-6 text-[#566772]">
            <span className="font-serif text-[20px] text-[#15212A]">Your lead team is named before departure.</span>{' '}
            Guide biographies, certification records, and staffing ratios are included in every expedition dossier.
          </p>
          <Link
            to="/enquire"
            className="group inline-flex shrink-0 items-center gap-3 border-b border-[#8FB0CA] pb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#29495D] transition-colors hover:border-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-4"
          >
            Request a guide dossier
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
