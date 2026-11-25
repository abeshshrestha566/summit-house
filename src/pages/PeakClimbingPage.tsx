import { Link } from 'react-router-dom';
import { getPeakClimbing } from '../data/expeditions';
import { PortfolioHero } from '../components/PortfolioHero';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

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
      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <RevealStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <RevealItem className="border border-[#E8EAE6] bg-white/95 p-7">
              <p className="font-mono text-[12px] text-[#536B5B]">Tier 01 · Glaciated Grade II</p>
              <h2 className="mt-2 font-serif text-[26px] text-[#171A18]">Foundational 6,000m Summits</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Island Peak (6,189m) and Mera Peak (6,476m) introduce glacier rope travel, crampon front-pointing, and fixed-line ascenders to fit high-altitude trekkers.
              </p>
            </RevealItem>
            <RevealItem className="border border-[#E8EAE6] bg-white/95 p-7">
              <p className="font-mono text-[12px] text-[#536B5B]">Tier 02 · Technical Grade III–IV</p>
              <h2 className="mt-2 font-serif text-[26px] text-[#171A18]">Technical Ridges &amp; Granite</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Lobuche East (6,119m), Chulu East (6,584m), and Ama Dablam (6,812m) demand confident rock-in-crampons movement, steep rappelling, and exposed ridge composure.
              </p>
            </RevealItem>
            <RevealItem className="border border-[#E8EAE6] bg-white/95 p-7">
              <p className="font-mono text-[12px] text-[#536B5B]">Tier 03 · 7,000m Bridge</p>
              <h2 className="mt-2 font-serif text-[26px] text-[#171A18]">8,000m Qualification Peaks</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                Himlung Himal (7,126m) and Baruntse (7,129m) build multi-camp rotation endurance above 7,000 metres without supplemental oxygen—essential prep before Everest or Manaslu.
              </p>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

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
