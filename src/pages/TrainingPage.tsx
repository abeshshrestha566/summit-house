import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

export function TrainingPage() {
  return (
    <div className="bg-white">
      <PageHeader
        kicker="Pre-Expedition Conditioning"
        title="Training & Preparation"
        description="Building durable aerobic endurance, cold-weather technical fluency, and high-altitude physiological resilience months before landing in Kathmandu."
        imageKey="sevenSummits"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Training & Preparation' }]}
      />

      {/* Conditioning Phases */}
      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <RevealStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <RevealItem className="border border-[#E8EAE6] bg-white p-8 transition-colors hover:border-[#B5A58B]">
              <p className="font-mono text-[12px] text-[#536B5B]">Phase 01 · 24–12 Weeks Out</p>
              <h2 className="mt-2 font-serif text-[28px] text-[#171A18]">Aerobic Base &amp; Joint Durability</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Establish 6–10 hours weekly of low-heart-rate Zone 2 uphill endurance (incline treadmill, steep trails, box step-ups) paired with eccentric leg strength to handle long descents.
              </p>
            </RevealItem>
            <RevealItem className="border border-[#E8EAE6] bg-white p-8 transition-colors hover:border-[#B5A58B]">
              <p className="font-mono text-[12px] text-[#536B5B]">Phase 02 · 12–4 Weeks Out</p>
              <h2 className="mt-2 font-serif text-[28px] text-[#171A18]">Weighted Load &amp; Technical Fluency</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Progress pack weights to 12–16kg on back-to-back weekend endurance days while rehearsing crampon walking, ascender passes, and gloved rappelling on vertical fixed ropes.
              </p>
            </RevealItem>
            <RevealItem className="border border-[#E8EAE6] bg-white p-8 transition-colors hover:border-[#B5A58B]">
              <p className="font-mono text-[12px] text-[#536B5B]">Phase 03 · Final 3 Weeks</p>
              <h2 className="mt-2 font-serif text-[28px] text-[#171A18]">Taper &amp; Gear Calibration</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Reduce training volume to arrive rested, complete final dental/medical checks, verify 8,000m boot and crampon fit, and review nutrition hydration habits.
              </p>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* Benchmarks & Consultation */}
      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">Objective Benchmarks</p>
            <h2 className="font-serif text-[34px] text-[#171A18]">Fitness &amp; Technical Requirements by Tier</h2>

            <div className="space-y-5">
              <div className="border border-[#E8EAE6] bg-white/95 p-6">
                <h3 className="font-serif text-[22px] text-[#171A18]">Himalayan Trekking (4,100m – 5,545m)</h3>
                <p className="mt-2 text-[14px] text-[#747A75]">
                  Ability to hike 5–8 hours daily across consecutive days carrying a 6–8kg daypack on stone steps. No technical rope skills required.
                </p>
              </div>
              <div className="border border-[#E8EAE6] bg-white/95 p-6">
                <h3 className="font-serif text-[22px] text-[#171A18]">6,000m – 7,000m Alpine Peaks</h3>
                <p className="mt-2 text-[14px] text-[#747A75]">
                  Sustained 8–12 hour summit-day endurance carrying 10–14kg, comfort in crampons and mountaineering boots, and smooth ascender/rappel control for Ama Dablam and Baruntse.
                </p>
              </div>
              <div className="border border-[#E8EAE6] bg-white/95 p-6">
                <h3 className="font-serif text-[22px] text-[#171A18]">8,000m Expeditions</h3>
                <p className="mt-2 text-[14px] text-[#747A75]">
                  Prior verified ascent of 6,500m–7,000m+ peaks, deep multi-day cold-weather camp resilience, and pre-expedition medical clearance.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 flex flex-col justify-between border border-[#E8EAE6] bg-white p-8">
            <div>
              <MediaImage imageKey="sherpaRidge" aspectClassName="aspect-[16/10]" />
              <h3 className="mt-6 font-serif text-[28px] text-[#171A18]">Pre-Expedition Consultations</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Every confirmed climber receives a one-on-one video review with our Kathmandu guiding lead covering:
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#171A18]">
                {[
                  'Itemized layering, boot warmth, and technical hardware audit',
                  'Realistic progression roadmap (e.g., Island Peak → Himlung → Manaslu)',
                  'Altitude acclimatization pacing and hydration targets',
                  'Mandatory evacuation insurance policy verification',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/enquire"
              className="mt-8 inline-flex items-center justify-center gap-2 bg-[#171A18] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#536B5B] transition-colors"
            >
              <span>Schedule a Pre-Expedition Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
