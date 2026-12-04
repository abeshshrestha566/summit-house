import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Clock3, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalCategory } from '../data/editorial';
import { IMAGES } from '../data/images';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const CATEGORIES: ('All' | JournalCategory)[] = [
  'All', 'Expedition Updates', 'Summit Achievements', 'Mountain Guides',
  'Trekking Guides', 'Nepal Travel Stories', 'Climbing Preparation', 'Company Announcements',
];

const PAGE_SIZE = 6;

type ViewMode = 'grid' | 'list';
type ReadTimeFilter = 'all' | 'quick' | 'deep';
type SortOrder = 'featured' | 'title';

const getInitials = (name: string) =>
  name
    .replace(/^(by|dr\.?|mr\.?|ms\.?)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export function JournalPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | JournalCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readTimeFilter, setReadTimeFilter] = useState<ReadTimeFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const articles = useMemo(
    () => {
      const filtered = JOURNAL_ARTICLES.filter((article) => {
        const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesQuery = !query || [article.title, article.excerpt, article.category, article.author].some((value) => value.toLowerCase().includes(query));
        const minutes = Number.parseInt(article.readTime, 10);
        const matchesReadTime = readTimeFilter === 'all' || (readTimeFilter === 'quick' ? minutes <= 5 : minutes >= 6);
        return matchesCategory && matchesQuery && matchesReadTime;
      });
      return sortOrder === 'title'
        ? [...filtered].sort((a, b) => a.title.localeCompare(b.title))
        : filtered;
    },
    [activeCategory, readTimeFilter, searchQuery, sortOrder],
  );
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchQuery, readTimeFilter, sortOrder]);

  const leadArticle = articles[0];
  const restArticles = articles.slice(1);
  const visibleArticles = restArticles.slice(0, visibleCount);
  const remaining = restArticles.length - visibleArticles.length;
  const heroArticle = JOURNAL_ARTICLES[0];
  const heroImage = IMAGES.journalFieldHero;
  const hasActiveFilters = activeCategory !== 'All' || Boolean(searchQuery) || readTimeFilter !== 'all' || sortOrder !== 'featured';
  const isMountainGuideView = activeCategory === 'Mountain Guides' && articles.length === 1;

  const clearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setReadTimeFilter('all');
    setSortOrder('featured');
  };

  const filterByCategory = (category: JournalCategory) => {
    setActiveCategory(category);
    document.getElementById('journal-archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="journal-alpine bg-[#F4F6F7] text-[#15212A]">
      <section className="relative overflow-hidden border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] bg-[radial-gradient(circle_at_18%_30%,rgba(204,219,228,0.65),transparent_58%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2.5 text-[13px] font-medium text-[#617482]">
              <Link to="/" className="transition-colors hover:text-[#142B38]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#1E3441]">Journal</span>
            </nav>

            <p className="inline-flex rounded-full border border-[#C8D5DD] bg-white/80 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#526C7D] shadow-[0_8px_24px_-20px_rgba(15,42,58,0.5)]">
              Dispatches &amp; Guides
            </p>

            <h1 className="mt-5 max-w-[650px] font-serif text-[48px] leading-[0.98] tracking-[-0.04em] text-[#111C23] sm:text-[60px] lg:text-[70px]">
              The Summit House
              <span className="block text-[#536E80]">Journal</span>
            </h1>

            <p className="mt-6 max-w-[570px] text-[17px] leading-8 text-[#566772]">
              Field notes, route intelligence, and mountain stories from our Kathmandu team and the people who know these high places best.
            </p>

            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#C9D5DC] pt-6">
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">{JOURNAL_ARTICLES.length}</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Field dispatches</p></div>
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">{CATEGORIES.length - 1}</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Editorial topics</p></div>
              <div><p className="font-serif text-[31px] leading-none text-[#172A36]">KTM</p><p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-[#71818B]">Written in Kathmandu</p></div>
            </div>

            <a href="#journal-archive" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#152B38] px-7 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2">
              Browse the journal
            </a>
          </div>

          <Link to={`/journal/${heroArticle.slug}`} aria-label={`Read ${heroArticle.title}`} className="group relative min-h-[340px] overflow-hidden rounded-[22px] border border-white/80 bg-[#142630] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_38px_90px_-42px_rgba(10,31,44,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-4 sm:min-h-[450px]">
            <img src={heroImage.src} alt={heroImage.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.035]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/88 via-[#07131B]/8 to-[#0B2434]/10" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-6 sm:p-8">
              <span className="rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md">Latest dispatch</span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/75">{heroArticle.readTime}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D8E4EB]">{heroArticle.category}</p>
              <p className="mt-3 line-clamp-3 max-w-xl font-serif text-[28px] leading-[1.08] text-white sm:text-[35px]">{heroArticle.title}</p>
              <div className="mt-5 flex items-center justify-between gap-5 border-t border-white/25 pt-4 text-[13px] text-white/75">
                <span>{heroArticle.author}</span>
                <span className="font-mono tracking-[0.1em] uppercase">{heroArticle.date}</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section id="journal-archive" aria-label="Filter journal stories" className="border-b border-[#DCE1DC] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-5 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] sm:p-8 lg:p-9">
          <div className="border-b border-[#D6E0E6] pb-7">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Journal archive</p>
                <h2 className="mt-3 font-serif text-[34px] leading-tight text-[#172A36]">Find your next read</h2>
              </div>
              <p className="max-w-xl text-[15px] leading-7 text-[#697983]">Search field notes and narrow the archive by topic, author, or reading length.</p>
            </div>

            <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(0,1fr)_230px_230px]">
              <label className="relative block">
                <span className="sr-only">Search journal stories</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
                <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search stories, topics, authors..." className="min-h-14 w-full rounded-xl border border-[#D6E0E6] bg-[#F4F7F9] py-3 pl-12 pr-11 text-[15px] text-[#172A36] placeholder:text-[#87959E] transition-colors focus:border-[#607E91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#607E91]/15" />
                {searchQuery && <button type="button" aria-label="Clear search" onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#697983] transition-colors hover:bg-[#E3EAF0] hover:text-[#172A36]"><X className="h-4 w-4" /></button>}
              </label>

              <label className="relative block">
                <span className="sr-only">Filter by reading time</span>
                <select value={readTimeFilter} onChange={(event) => setReadTimeFilter(event.target.value as ReadTimeFilter)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  <option value="all">Any reading time</option>
                  <option value="quick">Quick · up to 5 min</option>
                  <option value="deep">In depth · 6+ min</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>

              <label className="relative block">
                <span className="sr-only">Sort journal stories</span>
                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  <option value="featured">Featured order</option>
                  <option value="title">Title · A to Z</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>
            </div>
          </div>

          <div className="pt-6">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#697983]">Browse by topic</p>
            <div role="tablist" aria-label="Journal categories" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              const count = category === 'All' ? JOURNAL_ARTICLES.length : JOURNAL_ARTICLES.filter((article) => article.category === category).length;
              return <button key={category} type="button" role="tab" aria-selected={selected} onClick={() => setActiveCategory(category)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${selected ? 'border-[#29495D] bg-[#29495D] text-white shadow-sm' : 'border-[#D6E0E6] bg-white text-[#52616A] hover:border-[#8295A1] hover:bg-[#F4F7F9]'}`}>
                {category}<span className={`font-mono text-[11px] ${selected ? 'text-white/70' : 'text-[#83929B]'}`}>{String(count).padStart(2, '0')}</span>
              </button>;
            })}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE1DC] pt-5 text-[14px]">
            <p className="font-medium text-[#697983]">Showing <span className="text-[#172A36]">{articles.length}</span> of <span className="text-[#172A36]">{JOURNAL_ARTICLES.length}</span> stories</p>
            {hasActiveFilters && <button type="button" onClick={clearFilters} className="rounded-full border border-[#C7D4DC] px-4 py-2 font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white">Clear all filters</button>}
          </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-18">
        {leadArticle ? (
          <>
            <Reveal key={leadArticle.slug}>
              {isMountainGuideView ? (
                <article className="group mx-auto max-w-[1120px] overflow-hidden rounded-[24px] border border-[#D6E0E6] bg-white shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)] transition-all duration-500 hover:-translate-y-1 hover:border-[#AEBFC9] hover:shadow-[0_30px_75px_-42px_rgba(10,31,44,0.5)]">
                  <Link to={`/journal/${leadArticle.slug}`} aria-label={`Read ${leadArticle.title}`} className="relative block w-full overflow-hidden bg-[#142630]">
                    <MediaImage imageKey={leadArticle.image} aspectClassName="aspect-[16/8] sm:aspect-[16/7]" className="w-full transition-transform duration-700 group-hover:[&_img]:scale-[1.025]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/55 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/45 bg-[#102430]/70 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md">Mountain guide technical note</span>
                  </Link>
                  <div className="grid gap-6 px-6 py-8 sm:px-9 sm:py-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-11">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-[0.17em] uppercase text-[#526C7D]">{leadArticle.category}</p>
                      <p className="mt-3 text-[13px] font-medium text-[#697983]">{leadArticle.date} <span className="mx-2 text-[#8999A3]">/</span> {leadArticle.readTime}</p>
                      <p className="mt-4 text-[13px] text-[#697983]">By {leadArticle.author}</p>
                    </div>
                    <div>
                      <h2 className="font-serif text-[34px] leading-[1.06] tracking-[-0.025em] text-[#15212A] sm:text-[42px]">{leadArticle.title}</h2>
                      <p className="mt-5 text-[16px] leading-8 text-[#5F6F79]">{leadArticle.excerpt}</p>
                      <Link to={`/journal/${leadArticle.slug}`} className="mt-7 inline-flex min-h-11 items-center rounded-full border border-[#C7D4DC] px-5 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2">Read technical note</Link>
                    </div>
                  </div>
                </article>
              ) : (
              /* Featured story */
              <article className="group relative rounded-[28px] border border-[#D6E0E6] bg-white p-3 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)] transition-all duration-500 hover:-translate-y-1 hover:border-[#AEBFC9] hover:shadow-[0_30px_75px_-42px_rgba(10,31,44,0.5)] focus-within:ring-2 focus-within:ring-[#607E91] focus-within:ring-offset-4">
                <div className="grid gap-3 lg:grid-cols-12">
                  {/* Photo */}
                  <div className="relative overflow-hidden rounded-[20px] bg-[#142630] lg:col-span-7">
                    <MediaImage imageKey={leadArticle.image} aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[480px]" className="saturate-[0.95] transition-transform duration-700 ease-out group-hover:[&_img]:scale-[1.035]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/55 via-transparent to-[#07131B]/10" aria-hidden="true" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#102430]/50 px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md sm:left-5 sm:top-5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8FB0CA]" aria-hidden="true" />Featured story
                    </span>
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-[12px] font-medium text-[#29495D] shadow-sm backdrop-blur-sm sm:bottom-5 sm:left-5">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{leadArticle.readTime}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col px-3 pb-3 pt-4 sm:px-6 sm:pb-5 sm:pt-6 lg:col-span-5 lg:px-9 lg:pb-8 lg:pt-8">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Editor&apos;s selection</p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <button
                        type="button"
                        onClick={() => filterByCategory(leadArticle.category)}
                        aria-label={`Show all ${leadArticle.category} stories`}
                        className="relative z-10 inline-flex min-h-8 cursor-pointer items-center rounded-full border border-[#D6E0E6] bg-[#F4F7F9] px-3.5 text-[12px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      >
                        {leadArticle.category}
                      </button>
                      <span className="text-[13px] text-[#697983]">{leadArticle.date}</span>
                    </div>

                    <h2 className="mt-5 font-serif text-[30px] leading-[1.08] tracking-[-0.025em] text-[#15212A] sm:text-[36px] lg:text-[40px]">
                      <Link
                        to={`/journal/${leadArticle.slug}`}
                        className="line-clamp-4 transition-colors after:absolute after:inset-0 after:z-0 after:rounded-[28px] after:content-[''] group-hover:text-[#29495D] focus-visible:outline-none"
                      >
                        {leadArticle.title}
                      </Link>
                    </h2>

                    <p className="mt-5 line-clamp-3 text-[16px] leading-7 text-[#566772]">{leadArticle.excerpt}</p>

                    <div className="mt-auto pt-8">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E3EAEF] pt-5">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EAF0] font-mono text-[12px] font-semibold text-[#29495D]" aria-hidden="true">
                            {getInitials(leadArticle.author)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-[#15212A]">{leadArticle.author}</p>
                            <p className="text-[12px] text-[#697983]">Summit House field team</p>
                          </div>
                        </div>
                        <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#152B38] px-5 text-[13px] font-semibold text-white transition-all group-hover:bg-[#2D4859]">
                          Read story
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              )}
            </Reveal>

            {restArticles.length > 0 && (
              <section aria-labelledby="latest-dispatches-heading" className="mt-16 lg:mt-20">
                {/* Header + view toggle */}
                <div className="flex flex-col justify-between gap-5 border-b border-[#CBD7DE] pb-6 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">From the journal</p>
                    <h2 id="latest-dispatches-heading" className="mt-3 font-serif text-[34px] leading-[1.05] tracking-[-0.025em] text-[#15212A] sm:text-[40px]">
                      Latest <span className="text-[#536E80]">dispatches</span>
                    </h2>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <p className="text-[13px] text-[#697983]" aria-live="polite">
                      Showing <span className="font-semibold text-[#15212A]">{visibleArticles.length}</span> of <span className="font-semibold text-[#15212A]">{restArticles.length}</span> {restArticles.length === 1 ? 'story' : 'stories'}
                    </p>
                    <div role="group" aria-label="Layout" className="flex rounded-full border border-[#D6E0E6] bg-white p-1">
                      {([
                        { mode: 'grid', label: 'Grid view', Icon: LayoutGrid },
                        { mode: 'list', label: 'List view', Icon: List },
                      ] as const).map(({ mode, label, Icon }) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setViewMode(mode)}
                          aria-label={label}
                          aria-pressed={viewMode === mode}
                          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] ${viewMode === mode ? 'bg-[#29495D] text-white' : 'text-[#52616A] hover:bg-[#F4F7F9]'}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stories */}
                <RevealStagger
                  key={`${activeCategory}-${searchQuery}-${readTimeFilter}-${sortOrder}-${viewMode}`}
                  className={viewMode === 'grid' ? 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3' : 'mt-8 flex flex-col gap-5'}
                  stagger={0.05}
                >
                  {visibleArticles.map((article) => (
                    <RevealItem key={article.slug} className="flex">
                      <Link
                        to={`/journal/${article.slug}`}
                        aria-label={`Read ${article.title}`}
                        className={`group flex w-full overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-white shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] transition-all duration-500 hover:-translate-y-1 hover:border-[#AEBFC9] hover:shadow-[0_26px_60px_-38px_rgba(10,31,44,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                          viewMode === 'grid' ? 'flex-col' : 'flex-col sm:flex-row'
                        }`}
                      >
                        {/* Photo */}
                        <div className={`relative shrink-0 overflow-hidden bg-[#142630] ${viewMode === 'list' ? 'sm:w-[300px] lg:w-[360px]' : ''}`}>
                          <MediaImage
                            imageKey={article.image}
                            aspectClassName={viewMode === 'grid' ? 'aspect-[4/3]' : 'aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[220px]'}
                            className="saturate-[0.95] transition-transform duration-700 ease-out group-hover:[&_img]:scale-[1.045]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/45 via-transparent to-transparent" aria-hidden="true" />
                          <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full border border-white/60 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#29495D] shadow-sm">{article.category}</span>
                          <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-white">
                            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{article.readTime}
                          </span>
                        </div>

                        {/* Text */}
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#7A8A94]">{article.date}</p>
                          <h3 className={`mt-3 font-serif leading-[1.1] tracking-[-0.018em] text-[#15212A] transition-colors group-hover:text-[#29495D] ${viewMode === 'grid' ? 'line-clamp-3 text-[25px] sm:text-[26px]' : 'line-clamp-2 text-[26px] sm:text-[30px]'}`}>
                            {article.title}
                          </h3>
                          <p className={`mt-3 text-[15px] leading-7 text-[#697983] ${viewMode === 'grid' ? 'line-clamp-3' : 'line-clamp-2 sm:line-clamp-3'}`}>{article.excerpt}</p>

                          <div className="mt-auto pt-6">
                            <div className="flex items-center justify-between gap-4 border-t border-[#E3EAEF] pt-4">
                              <span className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3EAF0] font-mono text-[10px] font-semibold text-[#29495D]" aria-hidden="true">{getInitials(article.author)}</span>
                                <span className="truncate text-[12px] font-medium text-[#566772]">{article.author}</span>
                              </span>
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] text-[#29495D] transition-all group-hover:border-[#152B38] group-hover:bg-[#152B38] group-hover:text-white">
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </RevealItem>
                  ))}
                </RevealStagger>

                {/* Load more */}
                <div className="mt-10 flex flex-col items-center gap-4">
                  <div className="h-1 w-full max-w-[220px] overflow-hidden rounded-full bg-[#D6E0E6]" aria-hidden="true">
                    <div className="h-full rounded-full bg-[#29495D] transition-all duration-500" style={{ width: `${(visibleArticles.length / restArticles.length) * 100}%` }} />
                  </div>
                  {remaining > 0 ? (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-7 text-[14px] font-semibold text-[#29495D] transition-all hover:-translate-y-0.5 hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                    >
                      Show {Math.min(PAGE_SIZE, remaining)} more stories
                      <span className="font-mono text-[11px] opacity-70">{remaining} left</span>
                    </button>
                  ) : (
                    <p className="text-[13px] text-[#697983]">You have reached the end of the archive.</p>
                  )}
                </div>
              </section>
            )}
          </>
        ) : <div className="rounded-[22px] border border-dashed border-[#B9C8D1] bg-white px-6 py-16 text-center"><p className="font-serif text-[30px] text-[#172A36]">No stories found</p><p className="mt-3 text-[15px] text-[#697983]">Try another search, reading length, or editorial topic.</p><button type="button" onClick={clearFilters} className="mt-5 rounded-full border border-[#C7D4DC] px-5 py-2.5 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white">Clear all filters</button></div>}
      </main>
    </div>
  );
}