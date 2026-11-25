import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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

export function HomePage() {
  const eightThousanders = getEightThousanders().slice(0, 6);
  const stories = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <div className="bg-white text-[#171A18]">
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
      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.22em] text-[#536B5B] uppercase sm:text-[11px]">
                Field Notes &amp; Briefings
              </p>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.03] tracking-[-0.025em] text-[#171A18] sm:text-[44px] lg:text-[50px]">
                Stories &amp; Expedition Journal
              </h2>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171A18] hover:text-[#536B5B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read All Journal Dispatches</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {stories.map((article) => (
              <RevealItem key={article.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E2] bg-white shadow-[0_18px_45px_-36px_rgba(23,26,24,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B5A58B] hover:shadow-[0_24px_54px_-34px_rgba(23,26,24,0.28)]">
                  <Link to={`/journal/${article.slug}`} className="block overflow-hidden">
                    <MediaImage
                      imageKey={article.image}
                      aspectClassName="aspect-[16/10]"
                      className="group-hover:[&_img]:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#536B5B] sm:text-[10px]">
                        {article.category} · {article.readTime}
                      </p>
                      <h3 className="mt-2.5 font-serif text-[24px] leading-[1.08] text-[#171A18] sm:text-[26px]">
                        <Link
                          to={`/journal/${article.slug}`}
                          className="hover:text-[#536B5B] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#747A75]">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[#E8EAE6] pt-4 text-[12px] text-[#747A75]">
                      {article.author} · {article.date}
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* FINAL ENQUIRY CTA */}
      <section className="relative overflow-hidden bg-[#171A18] text-white">
        <img src={IMAGES.sevenSummits.src} alt={IMAGES.sevenSummits.alt} referrerPolicy="no-referrer" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171A18]/92 via-[#171A18]/65 to-[#171A18]/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/80 via-transparent to-[#171A18]/35" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 brightness-200 mix-blend-screen opacity-55" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-6 pt-24 pb-12 lg:px-10 lg:pt-32 lg:pb-14">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 font-mono text-[12px] tracking-[0.2em] uppercase">
              <span className="text-[#B5A58B]">01</span><span className="text-white/85">Begin Your Preparation</span>
            </p>
            <h2 className="mt-4 font-serif text-[42px] font-normal leading-[1.06] tracking-tight text-white sm:text-[54px] lg:text-[62px]">Your Next Chapter Is Up There.</h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/85">Start with a conversation in Kathmandu. Our expedition leaders will help shape an objective around your experience, season, and ambitions.</p>
            <div className="mt-9">
              <Link to="/enquire" className="inline-flex items-center gap-3 bg-white px-8 py-4 text-[12px] font-medium tracking-[0.16em] uppercase text-[#171A18] transition-colors hover:bg-[#B5A58B] hover:text-white whitespace-nowrap shrink-0">
                <span>Plan A Private Consultation</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/25 pt-6 sm:flex-row sm:items-center">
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


