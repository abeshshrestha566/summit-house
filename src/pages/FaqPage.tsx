import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GENERAL_FAQS, type FaqCategory } from '../data/editorial';
import { IMAGES } from '../data/images';

const FAQ_CATEGORIES: ('All' | FaqCategory)[] = [
  'All', 'Booking', 'Payments', 'Cancellation', 'Travel Insurance', 'Visas and Permits',
  'Fitness', 'Altitude Sickness', 'Equipment', 'Accommodation', 'Safety', 'Weather and Seasons',
];

type FaqSort = 'featured' | 'az' | 'topic';

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>('All');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<FaqSort>('featured');
  const [openQuestion, setOpenQuestion] = useState<string | null>(GENERAL_FAQS[0]?.question ?? null);

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = GENERAL_FAQS.filter((faq) => {
      const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesQuery = !normalizedQuery || faq.question.toLowerCase().includes(normalizedQuery) || faq.answer.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
    if (sortOrder === 'az') return [...filtered].sort((a, b) => a.question.localeCompare(b.question));
    if (sortOrder === 'topic') return [...filtered].sort((a, b) => a.category.localeCompare(b.category) || a.question.localeCompare(b.question));
    return filtered;
  }, [selectedCategory, query, sortOrder]);

  const changeCategory = (category: 'All' | FaqCategory) => {
    setSelectedCategory(category);
    setOpenQuestion(null);
  };

  const clearFilters = () => {
    setQuery('');
    setSortOrder('featured');
    changeCategory('All');
  };

  const hasActiveFilters = query.trim() !== '' || selectedCategory !== 'All' || sortOrder !== 'featured';

  return (
    <div className="bg-white text-[#171A18]">
      <section className="relative overflow-hidden border-b border-[#E8EAE6] bg-[#F5F6F3]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-[12px] font-medium text-[#747A75]">
              <Link to="/" className="transition-colors hover:text-[#171A18]">Home</Link><span aria-hidden="true">/</span><span className="text-[#171A18]">FAQ</span>
            </nav>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]"><span className="h-1.5 w-1.5 rounded-full bg-[#536B5B]" />Planning your expedition</p>
            <h1 className="max-w-[650px] font-serif text-[44px] leading-[1.02] tracking-[-0.035em] sm:text-[58px] lg:text-[68px]">Frequently Asked Questions</h1>
            <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-[#626A64] sm:text-[16px]">Clear guidance for planning your Himalayan journey, from permits and payments to preparation, safety, and time in the mountains.</p>
            <div className="mt-9 flex flex-wrap gap-x-9 gap-y-5 border-t border-[#DCE1DC] pt-6">
              <div><p className="font-serif text-[30px] leading-none">{GENERAL_FAQS.length}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Answers</p></div>
              <div><p className="font-serif text-[30px] leading-none">{FAQ_CATEGORIES.length - 1}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Topics</p></div>
              <div><p className="font-serif text-[30px] leading-none">24/7</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Field support</p></div>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#25312B] shadow-[0_24px_60px_-32px_rgba(23,26,24,0.45)] sm:min-h-[410px]">
            <img src={IMAGES.faqHero.src} alt={IMAGES.faqHero.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101613]/80 via-[#101613]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/70">Summit House support</p><p className="mt-2 font-serif text-[24px] text-white sm:text-[28px]">Prepare with confidence</p></div>
              <Link to="/contact" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#171A18]" aria-label="Contact Summit House"><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Search and filter frequently asked questions" className="border-b border-[#DCE1DC] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-5 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] sm:p-8 lg:p-9">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Help centre</p>
                <h2 className="mt-3 font-serif text-[34px] leading-tight text-[#171A18]">Find the answer you need</h2>
              </div>
              <p className="max-w-xl text-[15px] leading-7 text-[#626A64]">Search expedition guidance and narrow the answers by planning topic, preparation stage, or alphabetical order.</p>
            </div>

            <div className="mt-8 grid gap-3 border-b border-[#DCE1DC] pb-7 lg:grid-cols-[minmax(0,1fr)_230px_230px]">
              <label className="relative block">
                <span className="sr-only">Search questions and answers</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search permits, insurance, altitude..." className="min-h-14 w-full rounded-xl border border-[#D6E0E6] bg-[#F4F7F9] py-3 pl-12 pr-11 text-[15px] text-[#172A36] placeholder:text-[#87959E] transition-colors focus:border-[#607E91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#607E91]/15" />
                {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#697983] transition-colors hover:bg-[#E3EAF0] hover:text-[#172A36]"><X className="h-4 w-4" /></button>}
              </label>

              <label className="relative block">
                <span className="sr-only">Filter by topic</span>
                <select value={selectedCategory} onChange={(event) => changeCategory(event.target.value as 'All' | FaqCategory)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  {FAQ_CATEGORIES.map((category) => <option key={category} value={category}>{category === 'All' ? 'All topics' : category}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>

              <label className="relative block">
                <span className="sr-only">Sort answers</span>
                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as FaqSort)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  <option value="featured">Featured order</option>
                  <option value="az">Question A–Z</option>
                  <option value="topic">Group by topic</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>
            </div>

            <div className="pt-6">
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#697983]">Browse by topic</p>
              <div className="flex flex-wrap gap-2" aria-label="Filter by topic">
                {FAQ_CATEGORIES.map((category) => {
                  const count = category === 'All' ? GENERAL_FAQS.length : GENERAL_FAQS.filter((faq) => faq.category === category).length;
                  const active = selectedCategory === category;
                  return <button key={category} type="button" aria-pressed={active} onClick={() => changeCategory(category)} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${active ? 'border-[#29495D] bg-[#29495D] text-white shadow-sm' : 'border-[#D6E0E6] bg-white text-[#52616A] hover:border-[#8295A1] hover:bg-[#F4F7F9]'}`}>
                    {category}<span className={`font-mono text-[11px] ${active ? 'text-white/70' : 'text-[#83929B]'}`}>{String(count).padStart(2, '0')}</span>
                  </button>;
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE1DC] pt-5 text-[14px]">
              <p className="text-[#697983]">Showing <span className="font-semibold text-[#172A36]">{filteredFaqs.length}</span> of {GENERAL_FAQS.length} answers</p>
              {hasActiveFilters && <button type="button" onClick={clearFilters} className="rounded-full border border-[#C7D4DC] px-4 py-2 font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white">Clear all filters</button>}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1080px] px-6 py-10 lg:px-10 lg:py-16">
        <section aria-label="Frequently asked questions" className="min-w-0">
          {filteredFaqs.length === 0 ? <div className="rounded-xl border border-dashed border-[#DCE1DC] bg-white px-6 py-16 text-center"><p className="font-serif text-[28px]">No answers found</p><p className="mt-2 text-[13px] text-[#747A75]">Try another search term or browse all topics.</p><button type="button" onClick={clearFilters} className="mt-4 text-[12px] font-semibold text-[#536B5B] underline underline-offset-4">Clear filters</button></div> : <div className="space-y-3">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openQuestion === faq.question;
              const panelId = `faq-answer-${index}`;
              return <article key={faq.question} className={`overflow-hidden rounded-xl border bg-white transition-all ${isOpen ? 'border-[#C9D2CA] shadow-[0_16px_38px_-30px_rgba(23,26,24,0.35)]' : 'border-[#E5E8E3] hover:border-[#C9D2CA]'}`}>
                <h3><button type="button" onClick={() => setOpenQuestion(isOpen ? null : faq.question)} aria-expanded={isOpen} aria-controls={panelId} className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6 sm:py-6">
                  <span className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-[10px] sm:flex ${isOpen ? 'bg-[#263A30] text-white' : 'bg-[#F2F4F1] text-[#747A75]'}`}>{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1"><span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] uppercase text-[#536B5B]">{faq.category}</span><span className="block font-serif text-[20px] leading-snug text-[#171A18] sm:text-[23px]">{faq.question}</span></span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? 'bg-[#263A30] text-white' : 'bg-[#F2F4F1] text-[#536B5B]'}`}><ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
                </button></h3>
                <AnimatePresence initial={false}>{isOpen && <motion.div id={panelId} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden"><div className="ml-5 border-t border-[#EEF0ED] px-5 pb-6 pt-4 sm:ml-[76px] sm:px-6"><p className="max-w-[72ch] text-[14px] leading-7 text-[#626A64] sm:text-[15px]">{faq.answer}</p></div></motion.div>}</AnimatePresence>
              </article>;
            })}
          </div>}
        </section>

      </main>
    </div>
  );
}
