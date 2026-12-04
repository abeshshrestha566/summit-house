import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock3, Share2 } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/editorial';
import { MediaImage } from '../components/MediaImage';

export function JournalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!article) {
    return (
      <main className="grid min-h-[60vh] place-items-center bg-[#F5F6F3] px-6 text-center">
        <div><p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#536B5B]">Journal archive</p><h1 className="mt-3 font-serif text-[40px] text-[#171A18]">Story not found</h1><p className="mt-3 text-[14px] text-[#747A75]">This dispatch may have moved or is no longer available.</p><Link to="/journal" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#263A30] px-5 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B]"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to the Journal</Link></div>
      </main>
    );
  }

  const related = JOURNAL_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url: shareUrl });
        return;
      } catch {
        // Fall back to copying the link when native sharing is dismissed or unavailable.
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white text-[#171A18]">
      <header className="bg-[#F5F6F3]">
        <div className="mx-auto max-w-[1120px] px-6 pb-10 pt-8 sm:pb-14 lg:px-10 lg:pt-10">
          <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-[12px] text-[#747A75]">
            <Link to="/" className="transition-colors hover:text-[#171A18]">Home</Link><span aria-hidden="true">/</span>
            <Link to="/journal" className="transition-colors hover:text-[#171A18]">Journal</Link><span aria-hidden="true">/</span>
            <span className="max-w-[240px] truncate text-[#171A18]">{article.category}</span>
          </nav>
          <div className="mx-auto max-w-[900px] text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#536B5B]"><span className="h-1.5 w-1.5 rounded-full bg-[#536B5B]" />{article.category}</p>
            <h1 className="mt-5 font-serif text-[38px] leading-[1.08] tracking-[-0.03em] sm:text-[52px] lg:text-[62px]">{article.title}</h1>
            <p className="mx-auto mt-5 max-w-[700px] text-[15px] leading-7 text-[#626A64] sm:text-[17px]">{article.excerpt}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[12px] text-[#747A75]">
              <span className="font-medium text-[#353C37]">By {article.author}</span><span className="hidden h-1 w-1 rounded-full bg-[#B5A58B] sm:block" /><span>{article.date}</span><span className="hidden h-1 w-1 rounded-full bg-[#B5A58B] sm:block" /><span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{article.readTime}</span>
            </div>
          </div>
        </div>
      </header>

      <figure className="mx-auto max-w-[1360px] px-0 pb-2 pt-8 sm:px-6 sm:pt-12 lg:px-10 lg:pt-14">
        <MediaImage imageKey={article.image} aspectClassName="aspect-[16/9] sm:aspect-[2/1] lg:aspect-[2.2/1]" priority />
        <figcaption className="px-6 pt-3 text-[11px] text-[#89918A] sm:px-0">A field dispatch from Summit House</figcaption>
      </figure>

      <main className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16 lg:px-10 lg:py-20">
        <article className="mx-auto w-full max-w-[68ch] space-y-6 text-[16px] leading-[1.85] text-[#444A45] sm:text-[18px]">
          {article.content.map((paragraph, index) => <p key={index} className={index === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[60px] first-letter:leading-[0.85] first-letter:text-[#536B5B]' : ''}>{paragraph}</p>)}
          <div className="border-t border-[#E8EAE6] pt-7">
            <Link to="/journal" className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#263A30] transition-colors hover:text-[#536B5B]"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />Explore all journal stories</Link>
          </div>
        </article>

        <aside className="h-fit rounded-xl border border-[#E5E8E3] bg-[#F7F8F6] p-5 lg:sticky lg:top-28">
          <p className="font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#536B5B]">About this dispatch</p>
          <p className="mt-3 text-[14px] font-medium leading-6 text-[#252B27]">Written by {article.author}</p>
          <p className="mt-1 text-[12px] leading-5 text-[#747A75]">Field knowledge and mountain perspective from our Kathmandu team.</p>
          <div className="mt-5 border-t border-[#DCE1DC] pt-4 text-[12px] text-[#747A75]">{article.date}<span className="mx-2 text-[#B5A58B]">/</span>{article.readTime}</div>
          <button type="button" onClick={handleShare} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE1DC] bg-white px-4 py-3 text-[12px] font-semibold text-[#263A30] transition-colors hover:border-[#536B5B] hover:bg-[#FBFCFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B] focus-visible:ring-offset-2">
            {copied ? <><Check className="h-4 w-4 text-[#536B5B]" aria-hidden="true" />Link copied</> : <><Share2 className="h-4 w-4" aria-hidden="true" />Share story</>}
          </button>
        </aside>
      </main>

      <section className="border-t border-[#E8EAE6] bg-[#F5F6F3]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-16">
          <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#DCE1DC] pb-4">
            <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#536B5B]">Keep exploring</p><h2 className="mt-1 font-serif text-[30px]">Related stories</h2></div>
            <Link to="/journal" className="hidden items-center gap-1.5 text-[12px] font-semibold text-[#263A30] transition-colors hover:text-[#536B5B] sm:inline-flex">All dispatches<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/journal/${item.slug}`} aria-label={`Read ${item.title}`} className="group flex w-full flex-col overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-white shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#AEBFC9] hover:shadow-[0_26px_60px_-38px_rgba(10,31,44,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2">
                <div className="relative overflow-hidden bg-[#142630]">
                  <MediaImage imageKey={item.image} aspectClassName="aspect-[4/3]" className="transition-transform duration-700 group-hover:[&_img]:scale-[1.045]" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101613]/25 via-transparent to-transparent opacity-70" />
                  <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full border border-white/60 bg-white/95 px-3.5 py-2 text-[11px] font-semibold text-[#29495D] shadow-sm">{item.category}</span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#102430]/80 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-sm"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{item.readTime}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-[#7A8A94]">{item.date}</p>
                  <h3 className="mt-3 line-clamp-3 font-serif text-[26px] leading-[1.12] tracking-[-0.015em] text-[#15212A] transition-colors group-hover:text-[#365A70]">{item.title}</h3>
                  <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-[#697983]">{item.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#DCE4E9] pt-4">
                    <span className="line-clamp-1 text-[12px] font-medium text-[#697983]">By {item.author}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C7D4DC] text-[#29495D] transition-all group-hover:border-[#29495D] group-hover:bg-[#29495D] group-hover:text-white"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
