import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Compass, MapPin, ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS, type TeamDepartment } from '../data/editorial';
import { EXPEDITIONS } from '../data/expeditions';
import { IMAGES } from '../data/images';
import { MediaImage } from '../components/MediaImage';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const cleanName = (name: string) => name.replace(/\s*\[Placeholder Profile\]/g, '');
const cleanCredentials = (credentials: string) => credentials.replace(/\s*Â· Replace with Verified Bio/g, '').replace(/\s*· Replace with Verified Bio/g, '');

const DEPARTMENT_CONTEXT: Record<TeamDepartment, string> = {
  Founders: 'Direction, governance, permits, and end-to-end expedition accountability.',
  'Expedition Leaders': 'Summit strategy, route decisions, weather windows, and high-altitude team leadership.',
  'Senior Mountain Guides': 'Technical movement, fixed-line systems, rope work, and alpine decision-making.',
  'Sherpa Team': 'High-altitude support, route preparation, load strategy, and summit-day partnership.',
  'Trekking Guides': 'Acclimatisation pacing, trail leadership, cultural context, and daily guest care.',
  'Operations & Logistics': 'Kathmandu planning, permits, aviation, communications, and emergency coordination.',
};

const PROFILE_DETAILS: Record<string, { headline: string; biography: string[]; historyLabel: string; summits: Array<{ year: string; achievement: string }> }> = {
  'founder-1': {
    headline: 'Accountability from plan to return.',
    biography: [
      'The Director of Mountaineering connects long-range expedition planning with the realities of movement above Base Camp. Route strategy, staffing ratios, permits, and upper-mountain systems are reviewed as one operating plan.',
      'The role remains accountable from the first Kathmandu briefing through the final team debrief, ensuring commercial decisions never sit apart from mountain safety.',
    ],
    historyLabel: 'Leadership priorities',
    summits: [
      { year: 'Route', achievement: 'Approves route architecture, rotation strategy, and high-camp movement plans.' },
      { year: 'Team', achievement: 'Confirms guide ratios, Sherpa assignments, and decision authority before departure.' },
      { year: 'Safety', achievement: 'Reviews oxygen, weather, medical, and evacuation redundancy across every objective.' },
    ],
  },
  'founder-2': {
    headline: 'The expedition begins in Kathmandu.',
    biography: [
      'The Expedition Operations Director turns a mountain objective into a coordinated system of permits, aviation, accommodation, cargo, communications, and medical support.',
      'From Kathmandu, this role keeps guests and field leaders connected to one accountable operations desk throughout the expedition.',
    ],
    historyLabel: 'Operational remit',
    summits: [
      { year: 'Plan', achievement: 'Coordinates permits, arrivals, briefings, cargo, and departure-specific logistics.' },
      { year: 'Field', achievement: 'Maintains live communication between Kathmandu, Base Camp, and evacuation partners.' },
      { year: 'Return', achievement: 'Closes permits, equipment movements, reporting, and post-expedition support.' },
    ],
  },
  'leader-1': {
    headline: 'Leading with judgement, not ego.',
    biography: [
      'Ram Lama grew up in Solukhumbu, walking the trails below Everest before joining his first expedition as a load carrier at nineteen. Two decades later he leads our highest and most committing objectives.',
      'He is known among clients for the calm with which he calls a retreat, and among the team for a rotation plan that has never produced a serious altitude incident.',
    ],
    historyLabel: 'Summit history',
    summits: [
      { year: '2013', achievement: 'Manaslu — first 8,000m summit as lead Sherpa' },
      { year: '2016', achievement: 'Everest × 2 in a single season' },
      { year: '2019', achievement: 'K2 without supplemental oxygen to Camp IV' },
      { year: '2022', achievement: 'Makalu — led the first fixing team of the season' },
      { year: '2025', achievement: 'Everest × 12 · 1:1 summit with a first-time 8,000m climber' },
    ],
  },
  'guide-1': {
    headline: 'Technique built around control.',
    biography: [
      'Our Senior Alpine Guide leads the technical phases where efficient rope work, precise foot placement, and calm communication matter most. Training begins below the route and continues through every transition.',
      'The guide’s responsibility includes the descent: anchors, rappels, fatigue, and changing conditions are treated with the same attention as upward movement.',
    ],
    historyLabel: 'Technical responsibilities',
    summits: [
      { year: 'Rock', achievement: 'Leads movement coaching for exposed ridges, mixed ground, and rock in crampons.' },
      { year: 'Rope', achievement: 'Manages fixed-line systems, anchor transitions, rappels, and rescue readiness.' },
      { year: 'Pace', achievement: 'Sets team spacing and turnaround decisions on technical summit days.' },
    ],
  },
  'sherpa-1': {
    headline: 'The mountain system behind every summit.',
    biography: [
      'The High-Altitude Sherpa Team is the operational backbone above Base Camp, preparing routes, establishing camps, managing oxygen caches, and partnering directly with climbers on summit rotations.',
      'Assignments are made by experience and objective, with transparent contracts, balanced loads, medical cover, and clearly defined decision authority.',
    ],
    historyLabel: 'High-altitude system',
    summits: [
      { year: 'Fixing', achievement: 'Supports route preparation, fixed-line checks, and safe passage between camps.' },
      { year: 'Oxygen', achievement: 'Stages, verifies, and monitors supplemental oxygen across the upper mountain.' },
      { year: 'Summit', achievement: 'Provides dedicated partnership, pacing, and descent support on summit day.' },
    ],
  },
  'trek-1': {
    headline: 'Pace, care, and local knowledge.',
    biography: [
      'Lead Trekking Guides shape the daily rhythm of an expedition approach: pacing, lodge coordination, trail safety, acclimatisation observations, and the cultural context of each valley.',
      'They are often the first to notice when a guest needs a slower day, a route adjustment, or medical review, making attentive leadership central to the role.',
    ],
    historyLabel: 'Trail leadership',
    summits: [
      { year: 'Pace', achievement: 'Sets conservative daily movement and acclimatisation profiles for the group.' },
      { year: 'Health', achievement: 'Tracks guest wellbeing, hydration, symptoms, and daily altitude response.' },
      { year: 'Place', achievement: 'Connects each route with local history, communities, and mountain culture.' },
    ],
  },
  'ops-1': {
    headline: 'Quiet coordination, always on.',
    biography: [
      'The Kathmandu Operations and Medical Desk is the continuous link between guests, field leaders, government offices, aviation partners, and emergency support.',
      'Its work is deliberately quiet: the right permit issued, the correct forecast delivered, a radio answered, or a contingency activated before it becomes a crisis.',
    ],
    historyLabel: 'Operations coverage',
    summits: [
      { year: 'Permit', achievement: 'Coordinates government documentation, conservation entries, and liaison requirements.' },
      { year: 'Weather', achievement: 'Distributes route-specific forecasts and maintains scheduled field check-ins.' },
      { year: 'Rescue', achievement: 'Coordinates medical advice, helicopter response, insurance, and ground transfers.' },
    ],
  },
};

function relevantProgrammes(department: TeamDepartment) {
  if (department === 'Trekking Guides') return EXPEDITIONS.filter((item) => item.primaryCategory === 'trekking').slice(0, 3);
  if (department === 'Senior Mountain Guides') return EXPEDITIONS.filter((item) => item.primaryCategory === '6000m' || item.primaryCategory === '7000m').slice(0, 3);
  if (department === 'Expedition Leaders' || department === 'Sherpa Team') return EXPEDITIONS.filter((item) => item.primaryCategory === '8000m').slice(0, 3);
  return EXPEDITIONS.slice(0, 3);
}

export function TeamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = TEAM_MEMBERS.find((item) => item.id === slug);

  if (!member) {
    return (
      <main className="grid min-h-[65vh] place-items-center bg-[#F4F7F9] px-6 text-center">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Team directory</p>
          <h1 className="mt-4 font-serif text-[44px] leading-tight text-[#15212A]">Profile unavailable</h1>
          <p className="mt-4 text-[16px] leading-7 text-[#697983]">This team profile may have moved or is not yet available.</p>
          <Link to="/team" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#152B38] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-[#29495D]"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Return to our team</Link>
        </div>
      </main>
    );
  }

  const name = cleanName(member.name);
  const credentials = cleanCredentials(member.credentials).split(/Â·|·/).map((item) => item.trim()).filter(Boolean);
  const heroImage = IMAGES[member.image];
  const programmes = relevantProgrammes(member.department);
  const related = TEAM_MEMBERS.filter((item) => item.id !== member.id).slice(0, 3);
  const profileDetails = PROFILE_DETAILS[member.id];
  const biography = profileDetails?.biography ?? [member.bio];

  return (
    <div className="bg-white text-[#15212A]">
      <section className="relative flex min-h-[78svh] w-full flex-col justify-between overflow-hidden bg-[#071017] text-white sm:min-h-[84svh]">
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center saturate-[0.92] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06100F]/92 via-[#06100F]/30 to-[#06100F]/28" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06100F]/24 via-transparent to-[#06100F]/20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06100F]/52 to-transparent" aria-hidden="true" />

        <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[820px] flex-col items-center px-4 pb-12 pt-40 text-center min-[390px]:px-5 sm:px-6 sm:pb-16 sm:pt-44 lg:px-10">
          <Reveal className="flex w-full flex-col items-center">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/75 sm:text-[11px] sm:tracking-[0.28em]">
              {member.department} <span className="px-1 text-white/45">Â·</span> {member.origin}
            </p>
            <h1 className="mt-4 font-serif text-[46px] font-normal leading-[0.96] tracking-[-0.04em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.5)] min-[390px]:text-[52px] sm:text-[66px] lg:text-[76px]">
              {name}
            </h1>
            <p className="mt-5 max-w-[590px] text-[16px] leading-7 text-white/80 sm:text-[17px]">
              {member.role} Â· Kathmandu, Nepal
            </p>
            <a
              href="#profile-biography"
              className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/55 bg-white/[0.08] px-7 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#172420] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071017]"
            >
              Discover the profile
            </a>
          </Reveal>
        </div>
      </section>

      <section id="profile-biography" className="scroll-mt-20 bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-24">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Biography</p>
            <h2 className="mt-4 max-w-2xl font-serif text-[40px] leading-[1.04] tracking-[-0.03em] text-[#15212A] sm:text-[50px]">{profileDetails?.headline ?? 'Experience shaped by the mountain.'}</h2>
            <div className="mt-8 max-w-3xl space-y-5">
              {biography.map((paragraph) => <p key={paragraph} className="text-[18px] leading-9 text-[#566772]">{paragraph}</p>)}
            </div>

            {profileDetails?.summits.length ? (
              <div className="mt-14">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">{profileDetails.historyLabel}</p>
                <div className="mt-6 border-t border-[#D6E0E6]">
                  {profileDetails.summits.map((summit) => (
                    <div key={`${summit.year}-${summit.achievement}`} className="grid gap-3 border-b border-[#D6E0E6] py-5 sm:grid-cols-[96px_1fr] sm:items-center sm:gap-7">
                      <p className="w-fit rounded-full bg-[#E9F0F4] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#36566A]">{summit.year}</p>
                      <p className="text-[16px] leading-7 text-[#4E606B]">{summit.achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-12 border-y border-[#D6E0E6] py-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Role within Summit House</p>
              <p className="mt-4 max-w-3xl font-serif text-[28px] leading-[1.25] text-[#29495D]">{DEPARTMENT_CONTEXT[member.department]}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-7 shadow-[0_24px_70px_-52px_rgba(10,31,44,0.5)] sm:p-8">
                <p className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]"><Compass className="h-4 w-4" aria-hidden="true" />Field assignment</p>
                <h2 className="mt-5 max-w-sm font-serif text-[34px] leading-[1.08] tracking-[-0.02em] text-[#15212A]">What this role is responsible for.</h2>
                <p className="mt-4 text-[14px] leading-7 text-[#62737E]">{DEPARTMENT_CONTEXT[member.department]}</p>

                <dl className="mt-7 divide-y divide-[#DCE4E9] border-y border-[#DCE4E9]">
                  <div className="grid grid-cols-[112px_1fr] gap-4 py-4"><dt className="font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-[#71838E]">Primary role</dt><dd className="text-[13px] leading-6 text-[#314650]">{member.role}</dd></div>
                  <div className="grid grid-cols-[112px_1fr] gap-4 py-4"><dt className="font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-[#71838E]">Home region</dt><dd className="flex gap-2 text-[13px] leading-6 text-[#314650]"><MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[#607E91]" aria-hidden="true" />{member.origin}</dd></div>
                  <div className="grid grid-cols-[112px_1fr] gap-4 py-4"><dt className="font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-[#71838E]">Discipline</dt><dd className="text-[13px] leading-6 text-[#314650]">{member.department}</dd></div>
                </dl>

                <div className="mt-7">
                  <p className="flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-[#71838E]"><ShieldCheck className="h-4 w-4" aria-hidden="true" />Current field credentials</p>
                  <ul className="mt-4 space-y-3">
                    {credentials.map((credential) => <li key={credential} className="flex gap-3 text-[13px] leading-6 text-[#52616A]"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#E9F0F4] text-[#36566A]"><Check className="h-3 w-3" aria-hidden="true" /></span>{credential}</li>)}
                  </ul>
                </div>
              </div>

              <div className="rounded-[20px] bg-[#102B3A] p-7 text-white sm:p-8">
                <p className="font-mono text-[9px] font-semibold tracking-[0.17em] uppercase text-[#B6CAD6]">Confirmed before departure</p>
                <p className="mt-4 text-[14px] leading-7 text-white/76">Named assignments, current certification, insurance, and staffing ratios are reconfirmed in every guest dossier.</p>
                <Link to={`/enquire?guide=${member.id}`} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#102B3A]">Request guide assignment<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {programmes.length > 0 && (
        <section className="border-y border-[#D6E0E6] bg-[#F4F7F9]">
          <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-24">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-medium tracking-[0.19em] uppercase text-[#526C7D]">Programme context</p>
                <h2 className="mt-2 max-w-3xl font-serif text-[34px] leading-[1.06] tracking-[-0.025em] text-[#15212A] sm:text-[39px] lg:text-[44px]">Objectives supported by this discipline</h2>
              </div>
              <Link to="/expeditions" className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b border-[#607E91] px-0 py-2 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#29495D] transition-colors hover:text-[#526C7D]">Explore expeditions<ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" /></Link>
            </Reveal>
            <p className="mt-3 max-w-[640px] text-[14px] leading-7 text-[#697983]">Assignments are confirmed by departure. These programmes show where this team discipline contributes to the wider expedition system.</p>
            <div className="mt-7 border-t border-[#CBD7DE]" aria-hidden="true" />
            <RevealStagger className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.06}>
              {programmes.map((expedition) => <RevealItem key={expedition.slug}><ExpeditionCard expedition={expedition} /></RevealItem>)}
            </RevealStagger>
          </div>
        </section>
      )}

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.19em] uppercase text-[#526C7D]">The wider team</p>
              <h2 className="mt-2 max-w-3xl font-serif text-[34px] leading-[1.06] tracking-[-0.025em] text-[#15212A] sm:text-[39px] lg:text-[44px]">More people behind the route</h2>
            </div>
            <Link to="/team" className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b border-[#607E91] px-0 py-2 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#29495D] transition-colors hover:text-[#526C7D]">View all profiles<ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" /></Link>
          </Reveal>
          <p className="mt-3 max-w-[640px] text-[14px] leading-7 text-[#697983]">Meet the guides, expedition leaders, and Kathmandu specialists who support every objective from planning through the final descent.</p>
          <div className="mt-7 border-t border-[#CBD7DE]" aria-hidden="true" />
          <RevealStagger className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {related.map((item) => (
              <RevealItem key={item.id}>
                <Link to={`/team/${item.id}`} className="group block overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#AEBFC9] hover:shadow-[0_24px_58px_-38px_rgba(10,31,44,0.5)]">
                  <MediaImage imageKey={item.image} aspectClassName="aspect-[4/3]" className="transition-transform duration-700 group-hover:[&_img]:scale-[1.04]" />
                  <div className="p-6"><p className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#607E91]">{item.department}</p><h3 className="mt-3 font-serif text-[27px] leading-tight text-[#15212A]">{cleanName(item.name)}</h3><p className="mt-2 text-[14px] leading-6 text-[#697983]">{item.role}</p><span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#29495D]">View profile<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></div>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#10232E] text-white">
        <img src={heroImage.src} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-[#07131B]/70" aria-hidden="true" />
        <Reveal className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A9BFCD]">Plan with the team in Kathmandu</p>
          <h2 className="mt-4 font-serif text-[42px] leading-[1.04] tracking-[-0.03em] sm:text-[54px]">Know who will lead your mountain.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-8 text-[#C9D8E1]">Request named guide assignments, verified credentials, staffing ratios, and the complete operations dossier for your departure.</p>
          <Link to="/enquire" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 text-[14px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB]">Speak with operations</Link>
        </Reveal>
      </section>
    </div>
  );
}
