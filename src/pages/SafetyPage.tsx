import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const SAFETY_PILLARS = [
  {
    num: '01.',
    title: 'High-Altitude Safety Protocols',
    body: 'Fixed-line inspections prior to team progression, redundant anchor clipping, conservative turnaround times on summit night, and pre-season harness/ascender competency verification.',
  },
  {
    num: '02.',
    title: 'Staged Acclimatization',
    body: 'Conservative vertical ascent rates above 3,000m, dedicated rest days, daily pulse-oximetry (SpO2) checks, and Lake Louise symptom screening to detect AMS early.',
  },
  {
    num: '03.',
    title: 'Emergency Response & Rescue',
    body: 'Pre-coordinated helicopter charter agreements out of Lukla, Namche, Samagaon, and Pokhara paired with mandatory high-altitude rescue insurance verification prior to trailhead departure.',
  },
  {
    num: '04.',
    title: 'Oxygen Management & Redundancy',
    body: 'Pre-tested regulators, dual face masks per climber on 8,000m peaks, high-flow Summit/Poisk cylinders staged ahead of summit pushes, and dedicated emergency medical reserves.',
  },
  {
    num: '05.',
    title: 'Medical Support & Gamow Chambers',
    body: 'Portable hyperbaric Gamow bags at 8,000m Base Camps, comprehensive trauma and high-altitude pharmacopeia kits, and coordination with Himalayan Rescue Association clinics.',
  },
  {
    num: '06.',
    title: 'Meteorological Weather Monitoring',
    body: 'Daily upper-tropospheric jet stream and wind-shear briefings from professional mountain forecasting services delivered directly to expedition leaders via satellite link.',
  },
  {
    num: '07.',
    title: 'Environmental & Waste Responsibility',
    body: 'Strict weigh-in / weigh-out cargo logging, carry-down human waste containment above Base Camp, solar-powered base communications, and zero single-use plastics on trails.',
  },
  {
    num: '08.',
    title: 'Fair Treatment of Mountain Staff',
    body: 'Transparent contracts, regulated porter load weight caps, technical winter gear provision, full high-altitude life and helicopter evacuation insurance, and fair summit bonuses.',
  },
];

export function SafetyPage() {
  return (
    <div className="bg-white">
      <PageHeader
        kicker="Operational Discipline & Ethics"
        title="Safety & Responsibility"
        description="Mountaineering at high altitude requires systematic redundancy, unemotional weather judgement, and genuine care for every Nepalese staff member and guest on the mountain."
        imageKey="baseCamp"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Safety & Responsibility' }]}
      />

      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <RevealStagger className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {SAFETY_PILLARS.map((item) => (
              <RevealItem key={item.num}>
                <div className="h-full border border-[#E8EAE6] bg-white p-8 transition-colors hover:border-[#B5A58B]">
                  <p className="font-mono text-[13px] text-[#536B5B]">{item.num}</p>
                  <h2 className="mt-2 font-serif text-[28px] leading-tight text-[#171A18]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#747A75]">{item.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-alpine-surface py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <div className="border border-[#E8EAE6] bg-white p-2.5">
              <MediaImage imageKey="khumbuTrail" aspectClassName="aspect-[4/3]" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">Prepare Before You Arrive</p>
            <h2 className="font-serif text-[34px] leading-tight text-[#171A18]">
              Physical Readiness Is Your First Layer of Safety
            </h2>
            <p className="text-[15px] leading-relaxed text-[#747A75]">
              Well-conditioned climbers conserve critical glycogen and thermal margin when moving above 7,000 metres. Review our structured training principles and gear standards before submitting an application.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/training"
                className="inline-flex items-center gap-2 bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#536B5B] transition-colors"
              >
                <span>Training &amp; Preparation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 border border-[#E8EAE6] bg-white px-6 py-3 text-[13px] font-medium text-[#171A18] hover:border-[#171A18]"
              >
                <span>Read Safety FAQs</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
