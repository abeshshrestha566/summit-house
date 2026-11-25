import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS, type TeamDepartment } from '../data/editorial';
import { PageHeader } from '../components/PageHeader';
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

export function TeamPage() {
  const [selectedDept, setSelectedDept] = useState<'All' | TeamDepartment>('All');

  const visibleMembers =
    selectedDept === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === selectedDept);

  return (
    <div className="bg-white">
      <PageHeader
        kicker="Leadership & Mountain Crew"
        title="Our Team & Sherpa Guides"
        description="Every Summit House departure is led directly by Nepalese high-altitude sirdars, IFMGA/NMA certified guides, and our Lazimpat operations desk."
        imageKey="sherpaRidge"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Our Team' }]}
      />

      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-7 lg:px-10">
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  selectedDept === dept
                    ? 'border-[#171A18] bg-[#171A18] text-white'
                    : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-[#747A75]">
            Transparency Notice: To avoid publishing unverified credentials or fabricated summit totals, profiles below represent our operational roles until individual verified guide dossiers are populated.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <RevealStagger
            key={selectedDept}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            stagger={0.06}
          >
            {visibleMembers.map((member) => (
              <RevealItem key={member.id} className="flex">
                <article className="group flex w-full flex-col border border-[#E8EAE6] bg-white transition-colors hover:border-[#B5A58B]">
                  <MediaImage
                    imageKey={member.image}
                    aspectClassName="aspect-[3/4]"
                    className="group-hover:[&_img]:scale-[1.03]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="text-[12px] font-medium text-[#536B5B]">
                        {member.department} · {member.origin}
                      </p>
                      <h2 className="mt-2 font-serif text-[26px] leading-tight text-[#171A18]">
                        {member.name}
                      </h2>
                      <p className="mt-1 text-[14px] font-medium text-[#171A18]">{member.role}</p>
                      <p className="mt-2 text-[12px] text-[#747A75]">{member.credentials}</p>
                      <p className="mt-4 text-[14px] leading-relaxed text-[#747A75]">{member.bio}</p>
                    </div>

                    <p className="mt-6 border-t border-[#E8EAE6] pt-4 text-[12px] italic text-[#747A75]">
                      {member.isPlaceholderNotice}
                    </p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>

          <Reveal className="mt-16 border border-[#E8EAE6] bg-alpine-surface p-8 lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[28px] text-[#171A18]">Request Verified Guide Assignment</h2>
              <p className="mt-2 text-[14px] text-[#747A75]">
                Named Climbing Sherpa pairings, guide certifications, and Department of Tourism credentials are provided directly inside your pre-expedition briefing dossier.
              </p>
            </div>
            <Link
              to="/enquire"
              className="mt-5 inline-flex items-center gap-2 bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#536B5B] lg:mt-0 shrink-0 transition-colors"
            >
              <span>Speak With Operations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
