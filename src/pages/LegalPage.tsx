import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Check, Printer } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

// Update these if your routes are different.
const PRIVACY_PATH = '/privacy';
const TERMS_PATH = '/terms';

// Set to a string such as 'January 2027' to show a "Last updated" line.
const LAST_UPDATED: string | null = null;

interface LegalSection {
  id: string;
  title: string;
  body: string[];
}

interface LegalContent {
  label: string;
  glance: string[];
  sections: LegalSection[];
}

const CONTENT: Record<'privacy' | 'terms', LegalContent> = {
  privacy: {
    label: 'Privacy Policy',
    glance: [
      'We collect your contact details and mountaineering history only to assess expedition readiness and prepare route dossiers.',
      'Passport and insurance details are shared only with Nepali authorities and domestic airlines, as the law requires.',
    ],
    sections: [
      {
        id: 'information-collected',
        title: 'Information Collected',
        body: [
          'When you submit an expedition enquiry or contact form, Summit House collects your name, email address, phone/WhatsApp contact, country of residence, and voluntary mountaineering history strictly to evaluate expedition readiness and prepare route dossiers.',
        ],
      },
      {
        id: 'permit-aviation-compliance',
        title: 'Permit & Aviation Compliance',
        body: [
          'For confirmed departures, passport and evacuation insurance details are shared solely with the Nepal Department of Tourism, national park authorities, and domestic airlines as mandated by law.',
        ],
      },
    ],
  },
  terms: {
    label: 'Terms & Conditions',
    glance: [
      'Every guest must hold emergency medical and helicopter evacuation cover up to the highest elevation of their itinerary.',
      'Lead guides and Expedition Directors have final authority over route progress, weather turnarounds, and descents.',
    ],
    sections: [
      {
        id: 'high-altitude-insurance',
        title: 'Mandatory High-Altitude Insurance',
        body: [
          'Every expedition and trekking guest must hold valid emergency medical and helicopter evacuation coverage up to the maximum summit elevation of their itinerary before departing Kathmandu.',
        ],
      },
      {
        id: 'mountain-authority',
        title: 'Mountain Authority & Turnaround Decisions',
        body: [
          'Lead guides and Expedition Directors retain sole operational authority over route progression, weather turnarounds, and mandatory descents in the event of acute altitude illness or objective hazards.',
        ],
      },
    ],
  },
};

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const content = CONTENT[mode];
  const [activeId, setActiveId] = useState(content.sections[0].id);

  // Highlight the section currently in view
  useEffect(() => {
    setActiveId(content.sections[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );
    content.sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [content]);

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setActiveId(id);
  };

  return (
    <div className="bg-white">
      <PageHeader
        align="center"
        kicker="Summit House Governance"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        description={
          isPrivacy
            ? 'How Summit House handles climber medical questionnaires, passport permit records, and enquiry communications.'
            : 'Operational terms governing Himalayan climbing permits, high-altitude evacuation insurance, weather delays, and booking deposits.'
        }
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
      />

      <section className="border-t border-[#D6E0E6] bg-[#F4F6F7]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="space-y-5 lg:sticky lg:top-28">
              {/* Document switcher */}
              <div role="group" aria-label="Legal documents" className="grid grid-cols-2 gap-1 rounded-full border border-[#D6E0E6] bg-white p-1">
                <Link
                  to={PRIVACY_PATH}
                  aria-current={isPrivacy ? 'page' : undefined}
                  className={`rounded-full px-3 py-2.5 text-center text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] ${isPrivacy ? 'bg-[#29495D] text-white' : 'text-[#52616A] hover:bg-[#F4F7F9]'}`}
                >
                  Privacy
                </Link>
                <Link
                  to={TERMS_PATH}
                  aria-current={!isPrivacy ? 'page' : undefined}
                  className={`rounded-full px-3 py-2.5 text-center text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] ${!isPrivacy ? 'bg-[#29495D] text-white' : 'text-[#52616A] hover:bg-[#F4F7F9]'}`}
                >
                  Terms
                </Link>
              </div>

              {/* Table of contents */}
              <nav aria-label="On this page" className="rounded-[22px] border border-[#D6E0E6] bg-white p-5 shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)]">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">On this page</p>
                <ol className="mt-4 space-y-1">
                  {content.sections.map((section, index) => {
                    const active = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(event) => scrollToSection(event, section.id)}
                          aria-current={active ? 'true' : undefined}
                          className={`flex items-start gap-3 rounded-xl px-3 py-2.5 text-[14px] leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] ${active ? 'bg-[#F4F7F9] font-semibold text-[#15212A]' : 'text-[#697983] hover:bg-[#F4F7F9] hover:text-[#15212A]'}`}
                        >
                          <span className={`mt-0.5 font-mono text-[11px] ${active ? 'text-[#29495D]' : 'text-[#87959E]'}`}>{String(index + 1).padStart(2, '0')}</span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E3EAEF] pt-4">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#29495D] transition-colors hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                  >
                    <Printer className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    Print
                  </button>
                  <a
                    href="#top"
                    onClick={(event) => {
                      event.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#29495D] transition-colors hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                  >
                    <ArrowUp className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    Top
                  </a>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="space-y-6 lg:col-span-9">
            {/* At a glance */}
            <Reveal>
              <div className="rounded-[24px] bg-[#152B38] p-7 text-white shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)] sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A9BFCD]">At a glance</p>
                  {LAST_UPDATED && <p className="text-[13px] text-[#A9BFCD]">Last updated {LAST_UPDATED}</p>}
                </div>
                <h2 className="mt-3 font-serif text-[30px] leading-[1.08] tracking-[-0.02em] sm:text-[36px]">
                  {isPrivacy ? 'The short version of how we handle your data.' : 'The short version of how we operate on the mountain.'}
                </h2>
                <ul className="mt-6 space-y-4">
                  {content.glance.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[15px] leading-7 text-[#C9D8E1]">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-white/15 pt-5 text-[13px] leading-6 text-[#A9BFCD]">
                  This summary is for convenience. The full clauses below apply.
                </p>
              </div>
            </Reveal>

            {/* Sections */}
            {content.sections.map((section, index) => (
              <Reveal key={section.id}>
                <article
                  id={section.id}
                  className="scroll-mt-28 rounded-[24px] border border-[#D6E0E6] bg-white p-7 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)] sm:p-9"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] font-mono text-[13px] font-semibold text-[#29495D]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-serif text-[28px] leading-[1.1] tracking-[-0.02em] text-[#15212A] sm:text-[32px]">{section.title}</h2>
                  </div>
                  <div className="mt-6 space-y-4 border-l-2 border-[#D6E0E6] pl-6 sm:pl-8">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-[16px] leading-8 text-[#566772]">{paragraph}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Questions */}
            <Reveal>
              <div className="flex flex-col gap-6 rounded-[24px] border border-[#D6E0E6] bg-[#F4F7F9] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Questions?</p>
                  <h2 className="mt-2 font-serif text-[26px] leading-[1.1] tracking-[-0.02em] text-[#15212A] sm:text-[30px]">
                    Ask our Kathmandu operations desk.
                  </h2>
                  <p className="mt-2 text-[15px] leading-7 text-[#697983]">
                    If anything in this {isPrivacy ? 'policy' : 'document'} is unclear, get in touch before you book.
                  </p>
                </div>
                <Link
                  to="/enquire"
                  className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#152B38] px-7 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                >
                  Speak with operations
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
