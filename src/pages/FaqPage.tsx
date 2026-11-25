import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GENERAL_FAQS, type FaqCategory } from '../data/editorial';
import { IMAGES } from '../data/images';

const FAQ_CATEGORIES: ('All' | FaqCategory)[] = [
  'All', 'Booking', 'Payments', 'Cancellation', 'Travel Insurance', 'Visas and Permits',
  'Fitness', 'Altitude Sickness', 'Equipment', 'Accommodation', 'Safety', 'Weather and Seasons',
];

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>('All');
  const [query, setQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string | null>(GENERAL_FAQS[0]?.question ?? null);

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return GENERAL_FAQS.filter((faq) => {
      const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesQuery = !normalizedQuery || faq.question.toLowerCase().includes(normalizedQuery) || faq.answer.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const changeCategory = (category: 'All' | FaqCategory) => {
    setSelectedCategory(category);
    setOpenQuestion(null);
  };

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
            <img src={IMAGES.baseCamp.src} alt={IMAGES.baseCamp.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101613]/80 via-[#101613]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/70">Summit House support</p><p className="mt-2 font-serif text-[24px] text-white sm:text-[28px]">Prepare with confidence</p></div>
              <Link to="/contact" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#171A18]" aria-label="Contact Summit House"><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Search and filter frequently asked questions" className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-7 lg:px-10 lg:py-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[#E8EAE6] pb-5 sm:flex-row sm:items-end">
            <div><p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]">Help centre</p><h2 className="mt-1 font-serif text-[28px]">What can we help with?</h2></div>
            <label className="relative block w-full sm:max-w-[390px]">
              <span className="sr-only">Search questions and answers</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747A75]" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search permits, insurance, altitude..." className="w-full rounded-xl border border-[#E2E6E1] bg-[#F7F8F6] py-3.5 pl-11 pr-10 text-[13px] text-[#171A18] placeholder:text-[#89918A] transition-colors focus:border-[#536B5B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#747A75] hover:bg-[#E8EAE6] hover:text-[#171A18]"><X className="h-3.5 w-3.5" /></button>}
            </label>
          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter by topic">
            {FAQ_CATEGORIES.map((category) => {
              const count = category === 'All' ? GENERAL_FAQS.length : GENERAL_FAQS.filter((faq) => faq.category === category).length;
              const active = selectedCategory === category;
              return <button key={category} type="button" aria-pressed={active} onClick={() => changeCategory(category)} className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2 sm:px-4 sm:text-[12px] ${active ? 'border-[#263A30] bg-[#263A30] text-white' : 'border-[#E8EAE6] bg-white text-[#4F5751] hover:border-[#8FA092] hover:bg-[#F7F8F6]'}`}>
                {category}<span className={`font-mono text-[10px] ${active ? 'text-white/65' : 'text-[#9AA19B]'}`}>{String(count).padStart(2, '0')}</span>
              </button>;
            })}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#F0F1EF] pt-4 text-[12px]">
            <p className="text-[#737B74]">Showing <span className="font-semibold text-[#171A18]">{filteredFaqs.length}</span> {filteredFaqs.length === 1 ? 'answer' : 'answers'}</p>
            {(query || selectedCategory !== 'All') && <button type="button" onClick={() => { setQuery(''); changeCategory('All'); }} className="font-semibold text-[#536B5B] transition-colors hover:text-[#171A18]">Clear filters</button>}
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:px-10 lg:py-16">
        <section aria-label="Frequently asked questions" className="min-w-0">
          {filteredFaqs.length === 0 ? <div className="rounded-xl border border-dashed border-[#DCE1DC] bg-white px-6 py-16 text-center"><p className="font-serif text-[28px]">No answers found</p><p className="mt-2 text-[13px] text-[#747A75]">Try another search term or browse all topics.</p><button type="button" onClick={() => { setQuery(''); changeCategory('All'); }} className="mt-4 text-[12px] font-semibold text-[#536B5B] underline underline-offset-4">Clear filters</button></div> : <div className="space-y-3">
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

        <aside className="h-fit rounded-2xl bg-[#263A30] p-6 text-white lg:sticky lg:top-28">
          <p className="font-mono text-[10px] font-semibold tracking-[0.17em] uppercase text-[#D3C3A5]">Still have a question?</p>
          <h2 className="mt-3 font-serif text-[28px] leading-tight">Talk with our team.</h2>
          <p className="mt-3 text-[13px] leading-6 text-white/70">Our Kathmandu operations team can help you plan the details of your expedition.</p>
          <Link to="/contact" className="mt-6 inline-flex w-full items-center justify-between rounded-lg bg-white px-4 py-3 text-[12px] font-semibold text-[#263A30] transition-colors hover:bg-[#E3D5BC]">Contact Summit House<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-[11px] text-white/65"><Check className="h-3.5 w-3.5 text-[#D3C3A5]" aria-hidden="true" />Personal guidance from Kathmandu</div>
        </aside>
      </main>
    </div>
  );
}
