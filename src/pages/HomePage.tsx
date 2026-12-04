import { Link } from 'react-router-dom';
import { ArrowRight, Clock3 } from 'lucide-react';
import { getEightThousanders } from '../data/expeditions';
import { JOURNAL_ARTICLES } from '../data/editorial';
import { IMAGES } from '../data/images';
import { FeaturedExpeditionsShowcase } from '../components/FeaturedExpeditionsShowcase';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';
import { ByTheNumbersSection } from '../components/ByTheNumbersSection';
import { ChooseObjectiveSection } from '../components/ChooseObjectiveSection';
import { MotionHero } from '../components/MotionHero';
import { OurStorySection } from '../components/OurStorySection';
import { SafetySystemsSection } from '../components/SafetySystemsSection';
import { SevenSummitsShowcase } from '../components/SevenSummitsShowcase';
import { TeamShowcaseSection } from '../components/TeamShowcaseSection';
import { TheRangeSection } from '../components/TheRangeSection';

const FIELD_NOTES_POOL = 8;

function FieldNotesSection() {
  const pool = JOURNAL_ARTICLES.slice(0, FIELD_NOTES_POOL);
  if (pool.length === 0) return null;

  const [leadStory, ...rest] = pool;
  const sideStories = rest.slice(0, 3);
  const leadDisplayTitle = leadStory.title.split(':')[0];

  return (
    <section aria-labelledby="field-notes-heading" className="border-b border-[#E8EAE6] bg-white">
      <div className="mx-auto max-w-[1360px] px-4 py-12 min-[390px]:px-5 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
        {/* Header */}
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-[#526C7D]">Field Notes &amp; Briefings</p>
            <h2 id="field-notes-heading" className="mt-4 font-serif text-[34px] font-normal leading-[1.02] tracking-[-0.03em] text-[#15212A] min-[390px]:text-[38px] sm:text-[48px] lg:text-[58px]">Stories from the high mountains</h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#566772] sm:text-[17px]">Route intelligence, summit reports, and mountain stories written by the team in Kathmandu.</p>
          </div>
          <Link to="/journal" className="group inline-flex shrink-0 items-center gap-4 border-b border-[#8FB0CA] pb-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#29495D] transition-colors hover:border-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-4">
            Full field journal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        {leadStory && (
          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#DCE1DC] pt-10 lg:grid-cols-12 lg:gap-14">
            {/* Lead story */}
            <Reveal className={sideStories.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <Link
                to={`/journal/${leadStory.slug}`}
                aria-label={`Read ${leadStory.title}`}
                className="group relative flex min-h-[390px] flex-col justify-end overflow-hidden rounded-2xl bg-[#25312B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-4 min-[390px]:min-h-[430px] sm:min-h-[460px] lg:h-full lg:min-h-[560px]"
              >
                <div className="absolute inset-0">
                  <MediaImage imageKey={leadStory.image} aspectClassName="h-full w-full" className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:[&_img]:scale-[1.04] [&_img]:h-full [&_img]:w-full [&_img]:object-cover" />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101613]/92 via-[#101613]/35 to-[#101613]/5" aria-hidden="true" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-6 sm:p-8">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-white/90 sm:text-[11px]">
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#B5A58B] align-middle" aria-hidden="true" />Featured dispatch
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#171A18]">
                    <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative p-6 sm:p-9">
                  <p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#D9CFBC] sm:text-[11px]">{leadStory.category}</p>
                  <h3 className="mt-3 max-w-[520px] font-serif text-[30px] leading-[1.06] tracking-[-0.02em] text-white sm:text-[38px]">{leadDisplayTitle}</h3>
                  <div className="mt-6 flex items-center justify-between gap-5 border-t border-white/25 pt-4 text-[13px] text-white/80">
                    <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{leadStory.readTime}</span>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/75">Read dispatch</span>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* More stories */}
            {sideStories.length > 0 && (
              <div className="flex flex-col lg:col-span-5">
                <p className="pb-4 font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[#747A75] sm:text-[11px]">More from the journal</p>
                <RevealStagger className="flex-1 divide-y divide-[#E3E7E2] border-y border-[#E3E7E2]" stagger={0.06}>
                  {sideStories.map((article, index) => (
                    <RevealItem key={article.slug}>
                      <Link
                        to={`/journal/${article.slug}`}
                        aria-label={`Read ${article.title}`}
                        className="group flex items-center gap-5 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-4 sm:gap-6"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#536B5B]">
                            <span className="tabular-nums text-[#B5A58B]">{String(index + 2).padStart(2, '0')}</span>
                            <span className="truncate">{article.category}</span>
                          </p>
                          <h3 className="mt-2.5 line-clamp-2 font-serif text-[21px] leading-[1.14] tracking-[-0.01em] text-[#171A18] transition-colors group-hover:text-[#536B5B] sm:text-[24px]">{article.title}</h3>
                          <p className="mt-3 text-[12px] text-[#747A75]">{article.readTime}</p>
                        </div>
                        <div className="w-24 shrink-0 overflow-hidden rounded-xl bg-[#25312B] sm:w-32">
                          <MediaImage imageKey={article.image} aspectClassName="aspect-square" className="saturate-[0.9] transition-transform duration-700 group-hover:[&_img]:scale-[1.06]" />
                        </div>
                      </Link>
                    </RevealItem>
                  ))}
                </RevealStagger>
              </div>
            )}
          </div>
        )}

        {/* Footer bar */}
        <div className="mt-10 flex justify-end border-t border-[#DCE1DC] pt-6">
          <Link
            to="/journal"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#263A30] px-7 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2"
          >
            Browse the full journal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const eightThousanders = getEightThousanders().slice(0, 6);

  return (
    <div className="home-alpine-palette bg-white text-[#171A18]">
      {/* 1. MOTION-INSPIRED KINETIC EXPEDITION HERO + HOVER SNOWFALL */}
      <MotionHero />

      {/* 2. SUMMIT HOUSE BY THE NUMBERS (REPLACING PILLARS SECTION) */}
      <ByTheNumbersSection />

      {/* 3. CHOOSE YOUR OBJECTIVE — INTERACTIVE PROGRAMME SELECTOR */}
      <ChooseObjectiveSection />

      {/* 4. FEATURED EXPEDITIONS */}
      <FeaturedExpeditionsShowcase />

      {/* 4. OUR STORY — EDITORIAL ORIGIN & SOLUKHUMBU HERITAGE */}
      <OurStorySection />

      {/* 5. THE RANGE — INTERACTIVE SIGNATURE PEAK SHOWCASE */}
      <TheRangeSection />

      {/* 6. POPULAR 8,000M PEAKS */}
      <FeaturedExpeditionsShowcase
        expeditions={eightThousanders}
        eyebrow="The Fourteen Highest Summits"
        title="8,000m Himalayan & Karakoram Peaks"
        description="Complete seasonal programmes across the highest mountains, supported by personal Sherpa teams and Kathmandu-led logistics."
        backdropTop="FOURTEEN"
        backdropBottom="8000 METRES"
        allHref="/8000m-peaks"
        allLabel="Explore All 14 Peaks"
      />

      {/* 7. THE SEVEN SUMMITS PROGRAMME (INTERACTIVE 7-PEAK SELECTOR) */}
      <SevenSummitsShowcase />

      {/* 8. SAFETY SYSTEMS (HOTSPOT PLATE + 2x5 PROTOCOL MATRIX) */}
      <SafetySystemsSection />

      {/* 9. THE TEAM (4-COLUMN EDITORIAL LEADERS) */}
      <TeamShowcaseSection />

      {/* 10. FEATURED STORIES & EXPEDITION JOURNAL */}
      <FieldNotesSection />

      {/* FINAL ENQUIRY CTA */}
      <section className="relative overflow-hidden bg-[#171A18] text-white">
        <img src={IMAGES.sevenSummits.src} alt={IMAGES.sevenSummits.alt} referrerPolicy="no-referrer" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171A18]/92 via-[#171A18]/65 to-[#171A18]/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/80 via-transparent to-[#171A18]/35" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 brightness-200 mix-blend-screen opacity-55" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 pb-10 pt-16 min-[390px]:px-5 sm:px-6 sm:pb-12 sm:pt-24 lg:px-10 lg:pt-32 lg:pb-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="flex items-center justify-center gap-3 font-mono text-[12px] tracking-[0.2em] uppercase">
              <span className="text-[#B5A58B]">01</span><span className="text-white/85">Begin Your Preparation</span>
            </p>
            <h2 className="mt-4 font-serif text-[36px] font-normal leading-[1.06] tracking-tight text-white sm:text-[54px] lg:text-[62px]">Your Next Chapter Is Up There.</h2>
            <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-white/85">Start with a conversation in Kathmandu. Our expedition leaders will help shape an objective around your experience, season, and ambitions.</p>
            <div className="mt-9">
              <Link to="/enquire" className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 bg-white px-5 py-3.5 text-center text-[11px] font-medium tracking-[0.12em] uppercase text-[#171A18] transition-colors hover:bg-[#B5A58B] hover:text-white min-[390px]:w-auto min-[390px]:px-7 min-[390px]:text-[12px] min-[390px]:tracking-[0.16em] sm:px-8 sm:py-4">
                <span>Plan A Private Consultation</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/25 pt-6 text-center sm:mt-20 sm:flex-row sm:gap-10">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/80">Nepal Based · Small Private Teams · Since 2004</p>
            <Link to="/team" className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white/90 transition-colors hover:text-[#B5A58B] whitespace-nowrap shrink-0">
              <span>Meet The Expedition Team</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
