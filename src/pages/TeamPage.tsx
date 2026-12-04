import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { TEAM_MEMBERS, type TeamDepartment } from '../data/editorial';
import { IMAGES, type ImageKey } from '../data/images';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const DEPARTMENTS: ('All' | TeamDepartment)[] = [
  'All',
  'Founders',
  'Expedition Leaders',
  'Senior Mountain Guides',
  'Sherpa Team',
  'Trekking Guides',
  'Operations & Logistics',
];

const cleanName = (name: string) => name.replace(/\s*\[Placeholder Profile\]/g, '');

const TEAM_CATEGORY_LABELS: Record<TeamDepartment, string> = {
  Founders: 'Founder',
  'Expedition Leaders': 'Expedition Leader',
  'Senior Mountain Guides': 'Mountain Guide',
  'Sherpa Team': 'Sherpa Team',
  'Trekking Guides': 'Trekking Guide',
  'Operations & Logistics': 'Operations',
};

const TEAM_CARD_IMAGES: Record<string, ImageKey> = {
  'founder-1': 'teamFounderMountaineering',
  'founder-2': 'teamFounderOperations',
  'leader-1': 'teamExpeditionLeader',
  'guide-1': 'teamTechnicalGuide',
  'sherpa-1': 'teamSherpaTeam',
  'trek-1': 'teamTrekkingGuides',
  'ops-1': 'teamOperationsTeam',
};
const cleanCredentials = (credentials: string) => credentials.replace(/\s*· Replace with Verified Bio/g, '');

export function TeamPage() {
  const [selectedDept, setSelectedDept] = useState<'All' | TeamDepartment>('All');
  const visibleMembers = selectedDept === 'All'
    ? TEAM_MEMBERS
    : TEAM_MEMBERS.filter((member) => member.department === selectedDept);
  const heroImage = IMAGES.teamHero;
  const ctaImage = IMAGES.baseCamp;

  return (
    <div className="journal-alpine bg-[#F5F6F4] text-[#172420]">
      <section className="relative overflow-hidden border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] bg-[radial-gradient(circle_at_18%_30%,rgba(204,219,228,0.65),transparent_58%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2.5 text-[13px] font-medium text-[#617482]">
              <Link to="/" className="transition-colors hover:text-[#142B38]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#1E3441]">Our Team</span>
            </nav>
            <p className="inline-flex rounded-full border border-[#C8D5DD] bg-white/80 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#526C7D] shadow-[0_8px_24px_-20px_rgba(15,42,58,0.5)]">Leadership &amp; Mountain Crew</p>
            <h1 className="mt-5 max-w-[650px] font-serif text-[48px] leading-[0.98] tracking-[-0.04em] text-[#111C23] sm:text-[60px] lg:text-[70px]">
              The people behind
              <span className="block text-[#536E80]">every summit.</span>
            </h1>
            <p className="mt-6 max-w-[570px] text-[17px] leading-8 text-[#566772]">Nepalese expedition leadership, high-altitude guidance, and Kathmandu operations working as one house from first briefing to the final descent.</p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#C9D5DC] pt-6">
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">{TEAM_MEMBERS.length}</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Operational profiles</p></div>
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">{DEPARTMENTS.length - 1}</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Team disciplines</p></div>
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">KTM</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Operations base</p></div>
            </div>
            <a href="#team-directory" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#152B38] px-7 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2">Meet the team</a>
          </div>

          <div className="group relative min-h-[340px] overflow-hidden rounded-[22px] border border-white/80 bg-[#142630] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_38px_90px_-42px_rgba(10,31,44,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-4 sm:min-h-[450px]">
            <img src={heroImage.src} alt={heroImage.alt} className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.035]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/88 via-[#07131B]/8 to-[#0B2434]/10" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-6 sm:p-8">
              <span className="rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md">Nepal led</span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/75">Mountain leadership</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D8E4EB]">Summit House field team</p>
              <p className="mt-3 line-clamp-3 max-w-xl font-serif text-[28px] leading-[1.08] text-white sm:text-[35px]">Guided from Nepal, end to end.</p>
              <div className="mt-5 flex items-center justify-between gap-5 border-t border-white/25 pt-4 text-[13px] text-white/75">
                <span>Kathmandu operations</span>
                <span className="font-mono tracking-[0.1em] uppercase">Himalayan field crew</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="team-directory" aria-label="Filter team directory" className="border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-5 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] sm:p-8 lg:p-9">
            <div className="flex flex-col justify-between gap-5 border-b border-[#D6E0E6] pb-7 lg:flex-row lg:items-end">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Team directory</p>
                <h2 className="mt-3 font-serif text-[34px] leading-tight text-[#172A36]">Find the people behind the route</h2>
              </div>
              <p className="max-w-xl text-[15px] leading-7 text-[#697983]">Explore the leadership, guiding, Sherpa, trekking, and operations disciplines that support every departure.</p>
            </div>
            <div className="pt-6">
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#697983]">Browse by discipline</p>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Team departments">
                {DEPARTMENTS.map((department) => {
                  const selected = selectedDept === department;
                  const count = department === 'All' ? TEAM_MEMBERS.length : TEAM_MEMBERS.filter((member) => member.department === department).length;
                  return (
                    <button key={department} type="button" role="tab" aria-selected={selected} onClick={() => setSelectedDept(department)} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${selected ? 'border-[#29495D] bg-[#29495D] text-white shadow-sm' : 'border-[#D6E0E6] bg-white text-[#52616A] hover:border-[#8295A1] hover:bg-[#F4F7F9]'}`}>
                      {department}<span className={`font-mono text-[11px] ${selected ? 'text-white/70' : 'text-[#83929B]'}`}>{String(count).padStart(2, '0')}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE1DC] pt-5 text-[14px]">
              <p className="font-medium text-[#697983]">Showing <span className="text-[#172A36]">{visibleMembers.length}</span> of <span className="text-[#172A36]">{TEAM_MEMBERS.length}</span> profiles</p>
              <p className="inline-flex items-center gap-2 text-[13px] text-[#60727E]"><ShieldCheck className="h-4 w-4" aria-hidden="true" />Verified dossiers supplied before departure</p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1360px] bg-[#F5F6F4] px-6 py-14 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#CBD7DE] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">The expedition house</p>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.05] tracking-[-0.025em] text-[#15212A] sm:text-[44px]">
              Mountain leadership,
              <span className="block text-[#536E80]">one connected team</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-6 text-[#697983]">Profiles represent operational roles. Named assignments and verified individual credentials are confirmed in each guest briefing dossier.</p>
        </div>

        {/* Team cards */}
        <RevealStagger key={selectedDept} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {visibleMembers.map((member) => {
            const credentials = cleanCredentials(member.credentials)
              .split('·')
              .map((item) => item.trim())
              .filter(Boolean)
              .slice(0, 3);
            return (
              <RevealItem key={member.id} className="flex">
                <article className="group flex w-full flex-col overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-white shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#AEBFC9] hover:shadow-[0_26px_60px_-38px_rgba(10,31,44,0.52)]">
                  <div className="relative overflow-hidden bg-[#142630]">
                    <MediaImage imageKey={TEAM_CARD_IMAGES[member.id] ?? member.image} aspectClassName="aspect-[4/3]" className="saturate-[0.9] transition-transform duration-700 group-hover:[&_img]:scale-[1.045]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/75 via-[#07131B]/5 to-transparent" aria-hidden="true" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/95 px-3.5 py-2 text-[11px] font-semibold text-[#29495D] shadow-sm">{TEAM_CATEGORY_LABELS[member.department]}</span>
                    <p className="absolute inset-x-5 bottom-4 flex items-center gap-1.5 text-[13px] font-medium text-white/90">
                      <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span className="truncate">{member.origin}</span>
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-serif text-[28px] leading-[1.08] tracking-[-0.02em] text-[#15212A]">{cleanName(member.name)}</h3>
                    <p className="mt-2 text-[14px] font-semibold leading-5 text-[#29495D]">{member.role}</p>
                    <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-[#697983]">{member.bio}</p>

                    {credentials.length > 0 && (
                      <div className="mt-auto pt-6">
                        <div className="border-t border-[#E3EAEF] pt-5">
                          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#526C7D]">
                            <ShieldCheck className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                            Field credentials
                          </p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {credentials.map((item) => (
                              <li key={item} className="rounded-full border border-[#D6E0E6] bg-[#F4F7F9] px-3 py-1.5 text-[12px] font-medium leading-4 text-[#3C5566]">{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    <Link to={`/team/${member.id}`} className="group/link mt-5 inline-flex items-center justify-between gap-4 border-t border-[#E3EAEF] pt-5 text-[13px] font-semibold text-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2">
                      View full profile
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>

        <Reveal className="relative mt-16 overflow-hidden rounded-[28px] bg-[#152B38] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)]">
          <img
            src={ctaImage.src}
            alt={ctaImage.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.8]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#0B1F2B]/70" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/60 via-transparent to-[#07131B]/30" aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-2xl px-7 py-14 text-center sm:px-12 sm:py-20">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A9BFCD]">Guide assignment &amp; credentials</p>
            <h2 className="mt-4 font-serif text-[36px] leading-[1.04] tracking-[-0.03em] text-white sm:text-[48px]">
              Know who will lead
              <span className="block text-[#A9BFCD]">your mountain.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-8 text-[#C9D8E1]">
              Request the named guide pairing, certifications, insurance documentation, and departure-specific operations dossier for your expedition.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                to="/enquire"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-semibold text-[#152B38] transition-colors hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
              >
                Speak with operations
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
