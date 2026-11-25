import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

export function AboutPage() {
  return (
    <div className="bg-white">
      <PageHeader
        kicker="About Summit House"
        title="Born in the Himalayas. Engineered for the Highest Ground."
        description="Summit House is an independent Kathmandu-based mountaineering and luxury trekking company dedicated to transparent mountain leadership, 1:1 Sherpa partnership, and disciplined Himalayan logistics."
        imageKey="everestDawn"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Our Story & Why We Started */}
      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">
              01. Our Story &amp; Origin · Since 2004
            </p>
            <h2 className="font-serif text-[36px] leading-tight text-[#171A18]">
              The Mountains Are Our Home: Reclaiming Direct Himalayan Craft
            </h2>
            <p className="text-[16px] leading-relaxed text-[#747A75]">
              Founded in 2004 by Nepalese mountaineers raised in Solukhumbu beneath Everest, Summit House was established in Lazimpat, Kathmandu to unify world-class guest preparation with direct, accountable Himalayan ownership.
            </p>
            <p className="text-[16px] leading-relaxed text-[#747A75]">
              For decades, international climbers paid overseas brokers who sub-contracted the actual mountain work to local crews. When you climb with Summit House, the person inspecting your oxygen regulators, coordinating your Department of Tourism permit, and fixing lines on the Lhotse Face belongs to one continuous operational house.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6 border-t border-[#E8EAE6] pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">02. Philosophy &amp; Why We Started</p>
            <h2 className="font-serif text-[36px] leading-tight text-[#171A18]">
              Measured Ambition Over Speed
            </h2>
            <p className="text-[16px] leading-relaxed text-[#747A75]">
              High-altitude mountaineering cannot be rushed. Our philosophy pairs calm, unhurried Base Camp hospitality with conservative physiological pacing and clear turnaround thresholds. Summiting is meaningful only when every climber and Sherpa returns safely to the valley.
            </p>
            <p className="text-[16px] leading-relaxed text-[#747A75]">
              Every itinerary—from a 10-day Langtang trek to a 60-day Everest South Col rotation—is intentionally low-volume so our leaders know each guest’s conditioning, cold tolerance, and personal aspirations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Large Full-Width Mountain Photograph */}
      <section className="border-b border-[#E8EAE6] bg-alpine-surface py-12">
        <Reveal className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="border border-[#E8EAE6] bg-white p-2.5">
            <MediaImage imageKey="baseCamp" aspectClassName="aspect-[16/8]" />
          </div>
          <p className="mt-3 font-serif text-[14px] italic text-[#747A75]">
            Fig. 1 — High-altitude Base Camp staging on Himalayan glacial moraine prior to upper rotation launches.
          </p>
        </Reveal>
      </section>

      {/* Connection to Nepal & Local Expertise */}
      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <div className="h-full border border-[#E8EAE6] bg-white p-2.5">
              <MediaImage imageKey="khumbuTrail" aspectClassName="aspect-[4/3] lg:h-full" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-7 space-y-6">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">03. Connection to Nepal</p>
            <h2 className="font-serif text-[36px] leading-tight text-[#171A18]">
              Deep Roots Across Khumbu, Manaslu &amp; Mustang
            </h2>
            <p className="text-[16px] leading-relaxed text-[#747A75]">
              Nepal holds eight of the world’s fourteen eight-thousanders and a living alpine culture unmatched anywhere on Earth. Our guides, sirdars, and Base Camp chefs come from Pangboche, Namche, Makalu, Gorkha, and Manang—valleys they know across seasons.
            </p>
            <div className="grid grid-cols-1 gap-6 border-t border-[#E8EAE6] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-serif text-[22px] text-[#171A18]">Our Mission</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                  Deliver deeply prepared, ethical, and transparent Himalayan expeditions led firsthand by Nepalese mountain specialists and certified international alpine guides.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[22px] text-[#171A18]">Our Vision</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                  Set the benchmark for sustainable mountain hospitality in Nepal—where fair Sherpa compensation, clean glaciers, and safe mountaineering standards reinforce one another.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Responsible Tourism, Community Support & Safety */}
      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">04. Stewardship &amp; Safety</p>
            <h2 className="mt-2 font-serif text-[36px] leading-tight text-[#171A18]">
              Responsible Tourism &amp; Mountain Welfare
            </h2>
          </Reveal>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <RevealItem>
              <div className="h-full border border-[#E8EAE6] bg-white p-8">
                <h3 className="font-serif text-[24px] text-[#171A18]">Responsible Tourism</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                  Every expedition enforces strict cargo pack-out weighing, carry-down human waste containment above Base Camp, and solar-first electrical generation at base stations.
                </p>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="h-full border border-[#E8EAE6] bg-white p-8">
                <h3 className="font-serif text-[24px] text-[#171A18]">Community Support</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                  We prioritize direct seasonal employment with fair wages, regulated porter weight ceilings, winter equipment stipends, and local lodge sourcing across rural Himalayan districts.
                </p>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="h-full border border-[#E8EAE6] bg-white p-8">
                <h3 className="font-serif text-[24px] text-[#171A18]">Commitment to Safety</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                  Redundant oxygen masks and regulators, portable Gamow hyperbaric chambers, daily pulse oximetry checks, and 24/7 Kathmandu helicopter coordination anchor every climb.
                </p>
              </div>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* Large Closing Image & Links */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="border border-[#E8EAE6] bg-white p-2.5">
                <MediaImage imageKey="manasluMassif" aspectClassName="aspect-[16/10]" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
              <h2 className="font-serif text-[34px] leading-tight text-[#171A18]">
                Meet the Guides &amp; Operations Desk Behind Every Departure
              </h2>
              <p className="text-[15px] leading-relaxed text-[#747A75]">
                Explore our team structure, inspect our safety protocols in detail, or speak directly with our Kathmandu office about your next objective.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#536B5B] transition-colors"
                >
                  <span>Meet Our Team</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/safety"
                  className="inline-flex items-center gap-2 border border-[#E8EAE6] bg-white px-6 py-3 text-[13px] font-medium text-[#171A18] hover:border-[#171A18] transition-colors"
                >
                  <span>Safety Protocols</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
