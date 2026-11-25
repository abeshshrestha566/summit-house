import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Search, X } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalCategory } from '../data/editorial';
import { IMAGES } from '../data/images';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const CATEGORIES: ('All' | JournalCategory)[] = [
  'All', 'Expedition Updates', 'Summit Achievements', 'Mountain Guides',
  'Trekking Guides', 'Nepal Travel Stories', 'Climbing Preparation', 'Company Announcements',
];

export function JournalPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | JournalCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const articles = useMemo(
    () => JOURNAL_ARTICLES.filter((article) => {
      const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery = !query || [article.title, article.excerpt, article.category, article.author].some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    }),
    [activeCategory, searchQuery],
  );
  const leadArticle = articles[0];
  const restArticles = articles.slice(1);

  return (
    <div className="bg-[#F7F8F6] text-[#171A18]">
      <section className="border-b border-[#E8EAE6] bg-[#F5F6F3]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-[12px] font-medium text-[#747A75]">
              <Link to="/" className="transition-colors hover:text-[#171A18]">Home</Link><span aria-hidden="true">/</span><span className="text-[#171A18]">Journal</span>
            </nav>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]"><span className="h-1.5 w-1.5 rounded-full bg-[#536B5B]" />Dispatches &amp; Guides</p>
            <h1 className="max-w-[650px] font-serif text-[44px] leading-[0.98] tracking-[-0.035em] text-[#171A18] sm:text-[58px] lg:text-[68px]">The Summit House<br /><span className="text-[#536B5B]">Journal</span></h1>
            <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-[#626A64] sm:text-[16px]">Field notes, route knowledge, and mountain stories from our Kathmandu team and the people who know these places best.</p>
            <div className="mt-9 flex flex-wrap gap-x-9 gap-y-5 border-t border-[#DCE1DC] pt-6">
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">{JOURNAL_ARTICLES.length}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Field dispatches</p></div>
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">{CATEGORIES.length - 1}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Editorial topics</p></div>
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">KTM</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Written in Kathmandu</p></div>
            </div>
            <a href="#journal-archive" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#263A30] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#536B5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2">Browse stories<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#25312B] shadow-[0_24px_60px_-32px_rgba(23,26,24,0.45)] sm:min-h-[410px]">
            <img src={IMAGES.baseCamp.src} alt={IMAGES.baseCamp.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101613]/75 via-[#101613]/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/70">Stories from the field</p><p className="mt-2 font-serif text-[24px] text-white sm:text-[28px]">Knowledge for the journey</p></div>
              <span className="shrink-0 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-sm">Kathmandu, Nepal</span>
            </div>
          </div>
        </div>
      </section>

      <section id="journal-archive" aria-label="Filter journal stories" className="relative z-20 border-b border-[#E8EAE6] bg-[#F5F6F3] px-4 pb-5 sm:px-6 sm:pb-7">
        <div className="mx-auto -mt-7 max-w-[1280px] rounded-2xl border border-[#E5E8E3] bg-white p-5 shadow-[0_24px_70px_-44px_rgba(23,26,24,0.45)] sm:-mt-10 sm:p-7 lg:p-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[#E8EAE6] pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div><p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]">Journal archive</p><h2 className="mt-1 font-serif text-[28px] leading-tight text-[#171A18]">Find your next read</h2></div>
            <label className="relative block w-full sm:max-w-[360px]">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747A75]" aria-hidden="true" />
              <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search stories, topics, authors..." className="w-full rounded-xl border border-[#E2E6E1] bg-[#F7F8F6] py-3.5 pl-11 pr-10 text-[13px] text-[#171A18] placeholder:text-[#89918A] transition-colors focus:border-[#536B5B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10" />
              {searchQuery && <button type="button" aria-label="Clear search" onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#747A75] transition-colors hover:bg-[#E8EAE6] hover:text-[#171A18]"><X className="h-3.5 w-3.5" /></button>}
            </label>
          </div>
          <div className="pt-5">
            <p className="mb-3 text-[11px] font-medium text-[#737B74]">Browse by topic</p>
            <div role="tablist" aria-label="Journal categories" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              const count = category === 'All' ? JOURNAL_ARTICLES.length : JOURNAL_ARTICLES.filter((article) => article.category === category).length;
              return <button key={category} type="button" role="tab" aria-selected={selected} onClick={() => setActiveCategory(category)} className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2.5 text-[11px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2 sm:px-4 sm:text-[12px] ${selected ? 'border-[#263A30] bg-[#263A30] text-white shadow-sm' : 'border-[#E8EAE6] bg-white text-[#4F5751] hover:border-[#8FA092] hover:bg-[#F7F8F6]'}`}>
                {category}<span className={`font-mono text-[10px] ${selected ? 'text-white/65' : 'text-[#9AA19B]'}`}>{String(count).padStart(2, '0')}</span>
              </button>;
            })}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F1EF] pt-4 text-[12px]">
            <p className="font-medium text-[#737B74]">Showing <span className="text-[#171A18]">{articles.length}</span> of <span className="text-[#171A18]">{JOURNAL_ARTICLES.length}</span> stories</p>
            {(activeCategory !== 'All' || searchQuery) && <button type="button" onClick={() => { setActiveCategory('All'); setSearchQuery(''); }} className="font-semibold text-[#536B5B] transition-colors hover:text-[#171A18]">Clear filters</button>}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1360px] px-6 py-10 lg:px-10 lg:py-16">
        {leadArticle ? (
          <>
            <Reveal key={leadArticle.slug}>
              <article className="group overflow-hidden rounded-[20px] border border-[#E5E8E3] bg-white shadow-[0_18px_55px_-38px_rgba(23,26,24,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_65px_-36px_rgba(23,26,24,0.42)]">
                <div className="grid lg:grid-cols-12">
                  <Link to={`/journal/${leadArticle.slug}`} aria-label={`Read ${leadArticle.title}`} className="block overflow-hidden lg:col-span-7">
                    <MediaImage imageKey={leadArticle.image} aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[470px]" className="transition-transform duration-700 group-hover:[&_img]:scale-[1.035]" />
                  </Link>
                  <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:col-span-5 lg:px-12">
                    <p className="font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#536B5B]">Editor&apos;s selection</p>
                    <p className="mt-5 text-[12px] font-medium text-[#747A75]">{leadArticle.category}<span className="mx-2 text-[#B5A58B]">/</span>{leadArticle.date}</p>
                    <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] sm:text-[40px]">{leadArticle.title}</h2>
                    <p className="mt-4 text-[14px] leading-7 text-[#626A64]">{leadArticle.excerpt}</p>
                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E8EAE6] pt-5">
                      <span className="inline-flex items-center gap-2 text-[12px] text-[#747A75]"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{leadArticle.readTime}</span>
                      <Link to={`/journal/${leadArticle.slug}`} className="group/link inline-flex items-center gap-2 text-[12px] font-semibold text-[#263A30] transition-colors hover:text-[#536B5B]">Read story<ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" /></Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {restArticles.length > 0 && <>
            <div className="mb-6 mt-14 flex items-end justify-between border-b border-[#DCE1DC] pb-4">
              <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#536B5B]">From the journal</p><h2 className="mt-1 font-serif text-[30px]">Latest dispatches</h2></div>
              <p className="text-[12px] text-[#747A75]">{articles.length} {articles.length === 1 ? 'story' : 'stories'}</p>
            </div>

            <RevealStagger key={`${activeCategory}-${searchQuery}`} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
              {restArticles.map((article) => <RevealItem key={article.slug} className="flex">
                <Link to={`/journal/${article.slug}`} aria-label={`Read ${article.title}`} className="group flex w-full flex-col overflow-hidden rounded-[18px] border border-[#E5E8E3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C9D2CA] hover:shadow-[0_22px_46px_-30px_rgba(23,26,24,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2">
                  <div className="relative overflow-hidden bg-[#25312B]">
                    <MediaImage imageKey={article.image} aspectClassName="aspect-[16/10]" className="transition-transform duration-700 group-hover:[&_img]:scale-[1.045]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101613]/25 via-transparent to-transparent opacity-70" />
                    <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full border border-white/50 bg-white/95 px-3 py-1.5 text-[10px] font-semibold tracking-[0.03em] text-[#263A30] shadow-sm">{article.category}</span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#171A18]/75 px-2.5 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm"><Clock3 className="h-3 w-3" aria-hidden="true" />{article.readTime}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="font-mono text-[10px] tracking-[0.08em] text-[#8A918B]">{article.date}</p>
                    <h3 className="mt-2.5 line-clamp-3 font-serif text-[24px] leading-[1.17] tracking-[-0.01em] text-[#171A18] transition-colors group-hover:text-[#536B5B]">{article.title}</h3>
                    <p className="mt-3 line-clamp-2 text-[13px] leading-[1.7] text-[#747A75]">{article.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E8EAE6] pt-4">
                      <span className="text-[11px] font-medium text-[#747A75]">By {article.author}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE1DC] text-[#263A30] transition-all group-hover:border-[#263A30] group-hover:bg-[#263A30] group-hover:text-white"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                    </div>
                  </div>
                </Link>
              </RevealItem>)}
            </RevealStagger>
            </>}
          </>
        ) : <div className="rounded-xl border border-dashed border-[#DCE1DC] bg-white px-6 py-16 text-center"><p className="font-serif text-[28px]">No stories found</p><p className="mt-2 text-[13px] text-[#747A75]">Try another search or explore a different topic.</p><button type="button" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} className="mt-4 text-[12px] font-semibold text-[#536B5B] underline underline-offset-4">Clear filters</button></div>}
      </main>
    </div>
  );
}
