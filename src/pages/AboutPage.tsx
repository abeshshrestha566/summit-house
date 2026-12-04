import { Link } from 'react-router-dom';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';
import { IMAGES } from '../data/images';

const journey = [
  {
    place: 'Kathmandu',
    heading: 'Preparation begins with the people who will run the expedition.',
    body: 'The same operations team reviews your experience, shapes the itinerary, manages permits, checks equipment, and briefs the mountain crew. Nothing important is handed to a distant intermediary.',
    detail: 'Planning · permits · equipment',
  },
  {
    place: 'Base Camp',
    heading: 'Comfort is designed to protect performance.',
    body: 'Acclimatisation, recovery, nutrition, weather intelligence, and communications are treated as one system. The atmosphere stays calm because the work behind it is exacting.',
    detail: 'Acclimatisation · recovery · logistics',
  },
  {
    place: 'High Mountain',
    heading: 'Judgment matters more than momentum.',
    body: 'Low-volume teams, direct Sherpa partnership, and conservative turnaround decisions keep responsibility close to the climber when the margin for error becomes small.',
    detail: 'Leadership · pacing · safe return',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white text-[#15212A]">
      <section className="relative flex min-h-[78svh] w-full flex-col justify-between overflow-hidden bg-[#071017] text-white sm:min-h-[84svh]">
        <img
          src={IMAGES.aboutPrayerFlags.src}
          alt={IMAGES.aboutPrayerFlags.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center saturate-[0.92] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06100F]/92 via-[#06100F]/30 to-[#06100F]/28" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06100F]/24 via-transparent to-[#06100F]/20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06100F]/52 to-transparent" aria-hidden="true" />

        <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[820px] flex-col items-center px-6 pb-14 pt-44 text-center sm:pb-16 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/75">Our story · Nepal led since 2004</p>
          <h1 className="mt-4 font-serif text-[50px] font-normal leading-[0.96] tracking-[-0.04em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.5)] sm:text-[66px] lg:text-[76px]">
            Rooted in Nepal.<br />Reaching beyond.
          </h1>
          <p className="mt-5 max-w-[590px] text-[16px] leading-7 text-white/80">
            Local leadership, exact preparation, and quiet confidence on every mountain journey.
          </p>
          <a href="#our-story" className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/55 bg-white/[0.08] px-7 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#172420] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071017]">
            Discover our story
          </a>
        </div>
      </section>

      <section id="our-story" className="border-b border-[#D9E2E7] bg-white">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-6 py-20 lg:grid-cols-[220px_1fr] lg:gap-20 lg:px-10 lg:py-32">
          <Reveal>
            <p className="font-mono text-[12px] font-semibold tracking-[0.22em] uppercase text-[#526C7D]">The beginning</p>
            <p className="mt-6 font-serif text-[70px] leading-none tracking-[-0.05em] text-[#C4D0D7] lg:text-[92px]">2004</p>
            <p className="mt-3 text-[14px] leading-6 text-[#657681]">Lazimpat, Kathmandu<br />Nepal</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="max-w-[900px] font-serif text-[40px] leading-[1.08] tracking-[-0.03em] sm:text-[54px] lg:text-[62px]">
              Summit House began with a belief that still guides every departure.
            </h2>
            <div className="mt-10 grid gap-8 border-t border-[#D9E2E7] pt-8 text-[17px] leading-8 text-[#5D6C75] md:grid-cols-2 md:gap-12">
              <p>
                Climbers should know the people responsible for their expedition. Not only the person answering an email, but the team inspecting oxygen systems, coordinating permits, reading the route, and making decisions above Base Camp.
              </p>
              <p>
                Founded by Nepalese mountaineers with roots in Solukhumbu, Summit House brought that responsibility under one roof. The connection from Kathmandu to the mountain would remain direct, personal, and accountable.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[#D9E2E7] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
            <Reveal className="lg:sticky lg:top-32 lg:h-fit">
              <p className="font-mono text-[12px] font-semibold tracking-[0.22em] uppercase text-[#526C7D]">One house, end to end</p>
              <h2 className="mt-5 max-w-[480px] font-serif text-[42px] leading-[1.05] tracking-[-0.03em] sm:text-[54px]">Responsibility should never disappear between handovers.</h2>
              <p className="mt-6 max-w-[460px] text-[17px] leading-8 text-[#5D6C75]">
                The location changes. The standard and the line of communication do not.
              </p>
            </Reveal>

            <RevealStagger className="border-t border-[#C9D5DB]">
              {journey.map((stage) => (
                <RevealItem key={stage.place}>
                  <article className="grid gap-5 border-b border-[#C9D5DB] py-9 sm:grid-cols-[145px_1fr] sm:gap-10 lg:py-11">
                    <div>
                      <p className="font-mono text-[12px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">{stage.place}</p>
                      <p className="mt-3 text-[12px] leading-5 text-[#7A8991]">{stage.detail}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-[28px] leading-[1.18] tracking-[-0.015em] text-[#15212A] sm:text-[32px]">{stage.heading}</h3>
                      <p className="mt-4 text-[16px] leading-8 text-[#657681]">{stage.body}</p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      <section className="relative min-h-[720px] overflow-hidden bg-[#081219] text-white">
        <img
          src={IMAGES.sherpaRidge.src}
          alt={IMAGES.sherpaRidge.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07131B]/92 via-[#07131B]/55 to-[#07131B]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131B]/75 via-transparent to-[#07131B]/30" />

        <div className="relative mx-auto flex min-h-[720px] max-w-[1360px] items-end px-6 py-16 lg:px-10 lg:py-24">
          <Reveal className="max-w-[720px]">
            <p className="font-mono text-[12px] font-semibold tracking-[0.22em] uppercase text-white/65">The principle above all others</p>
            <p className="mt-6 font-serif text-[42px] leading-[1.08] tracking-[-0.03em] sm:text-[56px] lg:text-[64px]">
              The summit matters. The judgment that brings everyone home matters more.
            </p>
            <p className="mt-7 max-w-[560px] text-[17px] leading-8 text-white/72">
              We choose measured acclimatisation, small teams, clear turnaround thresholds, and direct Sherpa partnership because confidence at altitude must be earned before it is felt.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[#D9E2E7] bg-[#F4F7F9]">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10 lg:py-28">
          <Reveal className="lg:col-span-7">
            <MediaImage imageKey="manasluMassif" aspectClassName="aspect-[16/11]" />
            <div className="mt-4 flex justify-between gap-6 border-t border-[#C8D4DA] pt-4 text-[13px] leading-6 text-[#657681]">
              <span>Manaslu Himal</span>
              <span className="text-right">Gorkha District, Nepal</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:pl-4">
            <p className="font-mono text-[12px] font-semibold tracking-[0.22em] uppercase text-[#526C7D]">What has not changed</p>
            <h2 className="mt-5 font-serif text-[40px] leading-[1.06] tracking-[-0.03em] sm:text-[50px]">Small teams. Honest advice. Familiar faces.</h2>
            <p className="mt-6 text-[17px] leading-8 text-[#5D6C75]">
              Growth has never meant adding distance between our guests and our team. Every programme remains intentionally personal so our leaders understand the climber, not only the objective.
            </p>
            <div className="mt-8 divide-y divide-[#C8D4DA] border-y border-[#C8D4DA]">
              {['Direct access to our Kathmandu team', 'Low-volume, personally led departures', 'Safety decisions made close to the mountain'].map((item) => (
                <p key={item} className="py-4 text-[15px] font-medium leading-6 text-[#29495D]">{item}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/team" className="inline-flex min-h-12 items-center justify-center bg-[#152B38] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#526C7D] focus-visible:ring-offset-2">
                Meet the expedition team
              </Link>
              <Link to="/safety" className="inline-flex min-h-12 items-center justify-center border border-[#AEBFC8] bg-white px-7 text-[13px] font-semibold text-[#152B38] transition-colors hover:border-[#526C7D] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#526C7D] focus-visible:ring-offset-2">
                Read our safety approach
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#071017] text-white">
        <img src={IMAGES.sevenSummits.src} alt={IMAGES.sevenSummits.alt} referrerPolicy="no-referrer" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071017]/94 via-[#071017]/68 to-[#071017]/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071017]/82 via-transparent to-[#071017]/35" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-6 pb-12 pt-24 lg:px-10 lg:pb-14 lg:pt-32">
          <Reveal className="mx-auto max-w-[690px] text-center">
            <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-white/75">Begin your preparation</p>
            <h2 className="mt-4 font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.025em] text-white sm:text-[54px] lg:text-[62px]">Tell us where you hope to stand next.</h2>
            <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-8 text-white/78">Start with a conversation in Kathmandu. We will shape the right objective around your experience, season, and ambitions.</p>
            <div className="mt-9">
              <Link to="/enquire" className="inline-flex min-h-12 items-center justify-center bg-white px-8 py-4 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#15212A] transition-colors hover:bg-[#DCE5EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071017]">
                Plan a private consultation
              </Link>
            </div>
          </Reveal>
          <div className="mt-20 flex flex-col items-center justify-center gap-4 border-t border-white/25 pt-6 text-center sm:flex-row sm:gap-10">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/72">Nepal based · Small private teams · Since 2004</p>
            <Link to="/team" className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/88 transition-colors hover:text-white">Meet the expedition team</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
