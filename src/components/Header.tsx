import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditions';
import { JOURNAL_ARTICLES } from '../data/editorial';
import { MediaImage } from './MediaImage';

type MegaMenuKey = 'expeditions' | 'trekking' | 'peaks' | 'about' | null;

export function Header() {
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const isDarkHeroRoute =
    location.pathname === '/' ||
    /^\/expeditions\/[^/]+$/.test(location.pathname) ||
    /^\/trekking\/[^/]+$/.test(location.pathname);

  const isTransparent =
    isDarkHeroRoute && !isScrolled && openMenu === null && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        expeditions: EXPEDITIONS.filter((e) => e.featured).slice(0, 4),
        articles: JOURNAL_ARTICLES.slice(0, 2),
      };
    }
    return {
      expeditions: EXPEDITIONS.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.region.toLowerCase().includes(q) ||
          e.elevationDisplay.toLowerCase().includes(q)
      ).slice(0, 6),
      articles: JOURNAL_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  const toggleMenu = (key: MegaMenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenu(null)}
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          isDarkHeroRoute ? '-mb-[74px]' : ''
        } ${
          isTransparent
            ? 'border-b border-white/10 bg-transparent text-white'
            : 'border-b border-[#DCE1DC] text-[#171A18] shadow-[0_6px_24px_-12px_rgba(16,24,20,0.1)] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between gap-6 px-6 lg:px-10">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className={`font-serif text-[23px] font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#666666] ${
              isTransparent ? 'text-white' : 'text-[#171A18]'
            }`}
          >
            Summit House
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
          >
            <Link
              to="/"
              className={`py-2 transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'text-white/90 hover:text-white'
                  : 'text-[#747A75] hover:text-[#171A18]'
              }`}
            >
              Home
            </Link>

            {(
              [
                { key: 'expeditions', label: 'Expeditions' },
                { key: 'trekking', label: 'Trekking' },
                { key: 'peaks', label: 'Peak Climbing' },
                { key: 'about', label: 'About Us' },
              ] as const
            ).map((navItem) => (
              <button
                key={navItem.key}
                type="button"
                onMouseEnter={() => setOpenMenu(navItem.key)}
                onClick={() => toggleMenu(navItem.key)}
                aria-expanded={openMenu === navItem.key}
                className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#171A18] hover:text-black'
                }`}
              >
                <span>{navItem.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isTransparent ? 'text-white/75' : 'text-[#747A75]'
                  } ${openMenu === navItem.key ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            ))}

            <Link
              to="/journal"
              className={`py-2 transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'text-white/90 hover:text-white'
                  : 'text-[#171A18] hover:text-black'
              }`}
            >
              Journal
            </Link>
          </nav>

          {/* Zone 3: Search + Contact + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search expeditions, peaks, and journal"
              className={`flex h-10 w-10 items-center justify-center transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#747A75] hover:text-[#171A18]'
              }`}
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <Link
              to="/contact"
              className={`hidden md:inline-block px-2 py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#747A75] hover:text-[#171A18]'
              }`}
            >
              Contact
            </Link>

            <Link
              to="/enquire"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'bg-white text-[#171A18] hover:bg-[#D9D9D6] hover:text-black'
                  : 'bg-[#171A18] text-white hover:bg-[#3A3A3A]'
              }`}
            >
              <span>Enquire Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex h-10 w-10 items-center justify-center lg:hidden cursor-pointer ${
                isTransparent ? 'text-white' : 'text-[#171A18]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menus */}
        <AnimatePresence>
          {openMenu === 'expeditions' && (
            <motion.div
              key="mega-expeditions"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-menu-texture hidden lg:block border-t border-[#DCE1DC] text-[#171A18] shadow-[0_20px_44px_-20px_rgba(16,24,20,0.16)]"
            >
              <div>
                <div className="menu-mega-grid mx-auto grid max-w-[1360px] grid-cols-12 gap-12 px-10 py-9">
                  <div className="col-span-3 space-y-4">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Expedition Collections</p>
                    <ul className="space-y-2.5 text-[15px]">
                      <li>
                        <Link to="/expeditions" className="hover:text-[#536B5B] transition-colors">
                          All Expeditions
                        </Link>
                      </li>
                      <li>
                        <Link to="/8000m-peaks" className="hover:text-[#536B5B] transition-colors">
                          All 14 Eight-Thousanders
                        </Link>
                      </li>
                      <li>
                        <Link to="/seven-summits" className="hover:text-[#536B5B] transition-colors">
                          Seven Summits Programme
                        </Link>
                      </li>
                      <li>
                        <Link to="/peak-climbing" className="hover:text-[#536B5B] transition-colors">
                          6,000m – 7,000m Technical Climbs
                        </Link>
                      </li>
                      <li>
                        <Link to="/expeditions?category=private" className="hover:text-[#536B5B] transition-colors">
                          Private Custom Ascents
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-4 border-l border-[#E8EAE6] pl-8">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Flagship 8,000m Peaks</p>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
                      {[
                        { slug: 'everest', label: 'Mount Everest · 8,848.86m' },
                        { slug: 'k2', label: 'K2 · 8,611m' },
                        { slug: 'kangchenjunga', label: 'Kangchenjunga · 8,586m' },
                        { slug: 'lhotse', label: 'Lhotse · 8,516m' },
                        { slug: 'makalu', label: 'Makalu · 8,485m' },
                        { slug: 'manaslu', label: 'Manaslu · 8,163m' },
                        { slug: 'dhaulagiri', label: 'Dhaulagiri I · 8,167m' },
                        { slug: 'annapurna-i', label: 'Annapurna I · 8,091m' },
                      ].map((item) => (
                        <Link
                          key={item.slug}
                          to={`/expeditions/${item.slug}`}
                          className="text-[#171A18] hover:text-[#536B5B] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-5 grid grid-cols-2 gap-6">
                    <Link
                      to="/expeditions/everest"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="everestDawn" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Mount Everest · South Col
                      </p>
                      <p className="text-[12px] text-[#747A75]">8,848.86m · 60 Days · Spring</p>
                    </Link>
                    <Link
                      to="/expeditions/manaslu"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="manasluMassif" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Manaslu · True Summit
                      </p>
                      <p className="text-[12px] text-[#747A75]">8,163m · 42 Days · Autumn</p>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {openMenu === 'trekking' && (
            <motion.div
              key="mega-trekking"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-menu-texture hidden lg:block border-t border-[#DCE1DC] text-[#171A18] shadow-[0_20px_44px_-20px_rgba(16,24,20,0.16)]"
            >
              <div>
                <div className="menu-mega-grid mx-auto grid max-w-[1360px] grid-cols-12 gap-12 px-10 py-9">
                  <div className="col-span-3 space-y-4">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Himalayan Regions</p>
                    <ul className="space-y-2.5 text-[15px]">
                      <li>
                        <Link to="/trekking" className="hover:text-[#536B5B] transition-colors">
                          All Himalayan Treks
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/everest-base-camp" className="hover:text-[#536B5B] transition-colors">
                          Everest Base Camp · 5,545m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/everest-three-passes" className="hover:text-[#536B5B] transition-colors">
                          Everest Three Passes · 5,535m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/gokyo-lakes" className="hover:text-[#536B5B] transition-colors">
                          Gokyo Lakes &amp; Gokyo Ri · 5,357m
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-4 border-l border-[#E8EAE6] pl-8">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Classic &amp; Restricted Trails</p>
                    <ul className="space-y-2.5 text-[14px]">
                      <li>
                        <Link to="/trekking/annapurna-base-camp" className="hover:text-[#536B5B] transition-colors">
                          Annapurna Base Camp · 4,130m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/annapurna-circuit" className="hover:text-[#536B5B] transition-colors">
                          Annapurna Circuit · 5,416m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/manaslu-circuit" className="hover:text-[#536B5B] transition-colors">
                          Manaslu Circuit · 5,106m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/upper-mustang" className="hover:text-[#536B5B] transition-colors">
                          Upper Mustang · Forbidden Lo
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/langtang-valley" className="hover:text-[#536B5B] transition-colors">
                          Langtang Valley · 4,984m
                        </Link>
                      </li>
                      <li>
                        <Link to="/trekking/kanchenjunga-base-camp" className="hover:text-[#536B5B] transition-colors">
                          Kanchenjunga Base Camp · 5,143m
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-5 grid grid-cols-2 gap-6">
                    <Link
                      to="/trekking/everest-base-camp"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="khumbuTrail" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Everest Base Camp
                      </p>
                      <p className="text-[12px] text-[#747A75]">Khumbu Valley · 14 Days</p>
                    </Link>
                    <Link
                      to="/trekking/everest-three-passes"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="baseCamp" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Everest Three Passes
                      </p>
                      <p className="text-[12px] text-[#747A75]">High Alpine Loop · 20 Days</p>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {openMenu === 'peaks' && (
            <motion.div
              key="mega-peaks"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-menu-texture hidden lg:block border-t border-[#DCE1DC] text-[#171A18] shadow-[0_20px_44px_-20px_rgba(16,24,20,0.16)]"
            >
              <div>
                <div className="menu-mega-grid mx-auto grid max-w-[1360px] grid-cols-12 gap-12 px-10 py-9">
                  <div className="col-span-3 space-y-4">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Alpine Tiers</p>
                    <ul className="space-y-2.5 text-[15px]">
                      <li>
                        <Link to="/peak-climbing" className="hover:text-[#536B5B] transition-colors">
                          All 6,000m – 7,000m Peaks
                        </Link>
                      </li>
                      <li>
                        <Link to="/training" className="hover:text-[#536B5B] transition-colors">
                          Training &amp; Preparation
                        </Link>
                      </li>
                      <li>
                        <Link to="/safety" className="hover:text-[#536B5B] transition-colors">
                          Safety &amp; Operations
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-4 border-l border-[#E8EAE6] pl-8">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Nepalese Climbing Objectives</p>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
                      {[
                        { slug: 'ama-dablam', label: 'Ama Dablam · 6,812m' },
                        { slug: 'himlung-himal', label: 'Himlung Himal · 7,126m' },
                        { slug: 'baruntse', label: 'Baruntse · 7,129m' },
                        { slug: 'mera-peak', label: 'Mera Peak · 6,476m' },
                        { slug: 'island-peak', label: 'Island Peak · 6,189m' },
                        { slug: 'lobuche-east', label: 'Lobuche East · 6,119m' },
                        { slug: 'chulu-east', label: 'Chulu East · 6,584m' },
                        { slug: 'pisang-peak', label: 'Pisang Peak · 6,091m' },
                      ].map((item) => (
                        <Link
                          key={item.slug}
                          to={`/expeditions/${item.slug}`}
                          className="hover:text-[#536B5B] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-5 grid grid-cols-2 gap-6">
                    <Link
                      to="/expeditions/ama-dablam"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="amaDablam" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Ama Dablam · Southwest Ridge
                      </p>
                      <p className="text-[12px] text-[#747A75]">6,812m · Technical Grade IV</p>
                    </Link>
                    <Link
                      to="/expeditions/lobuche-east"
                      className="menu-feature-card group block border border-[#DCE1DC] bg-white/90 p-3 transition-colors hover:border-[#B5A58B] hover:bg-white"
                    >
                      <MediaImage imageKey="sherpaRidge" aspectClassName="aspect-[4/3]" className="mb-3" />
                      <p className="font-serif text-[18px] text-[#171A18] group-hover:text-[#536B5B] transition-colors">
                        Lobuche East
                      </p>
                      <p className="text-[12px] text-[#747A75]">6,119m · Technical Grade III</p>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {openMenu === 'about' && (
            <motion.div
              key="mega-about"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-menu-texture hidden lg:block border-t border-[#DCE1DC] text-[#171A18] shadow-[0_20px_44px_-20px_rgba(16,24,20,0.16)]"
            >
              <div>
                <div className="menu-mega-grid mx-auto grid max-w-[1360px] grid-cols-12 gap-12 px-10 py-9">
                  <div className="col-span-4 space-y-3">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Summit House</p>
                    <ul className="space-y-2.5 text-[15px]">
                      <li>
                        <Link to="/about" className="hover:text-[#536B5B] transition-colors">
                          Our Story &amp; Philosophy
                        </Link>
                      </li>
                      <li>
                        <Link to="/team" className="hover:text-[#536B5B] transition-colors">
                          Our Team &amp; Sherpa Guides
                        </Link>
                      </li>
                      <li>
                        <Link to="/safety" className="hover:text-[#536B5B] transition-colors">
                          Safety &amp; Responsibility
                        </Link>
                      </li>
                      <li>
                        <Link to="/training" className="hover:text-[#536B5B] transition-colors">
                          Training &amp; Preparation
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-4 space-y-3 border-l border-[#E8EAE6] pl-8">
                    <p className="text-[12px] font-medium tracking-wider text-[#747A75]">Resources &amp; Archive</p>
                    <ul className="space-y-2.5 text-[15px]">
                      <li>
                        <Link to="/gallery" className="hover:text-[#536B5B] transition-colors">
                          Visual Archive &amp; Gallery
                        </Link>
                      </li>
                      <li>
                        <Link to="/faq" className="hover:text-[#536B5B] transition-colors">
                          Frequently Asked Questions
                        </Link>
                      </li>
                      <li>
                        <Link to="/contact" className="hover:text-[#536B5B] transition-colors">
                          Kathmandu Operations Office
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="menu-consultation-card col-span-4 border border-[#DCE1DC] bg-white/90 p-6">
                    <p className="font-serif text-[20px] text-[#171A18]">Direct Kathmandu Consultation</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                      Speak directly with our Lazimpat expedition operations desk for custom itineraries, permits, and pre-season readiness reviews.
                    </p>
                    <Link
                      to="/enquire"
                      className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#536B5B] hover:text-[#171A18] transition-colors"
                    >
                      <span>Request Expedition Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="bg-menu-texture lg:hidden border-t border-[#DCE1DC] text-[#171A18] px-6 py-6 max-h-[82vh] overflow-y-auto">
            <div className="space-y-5">
              <div className="menu-mobile-links grid grid-cols-2 gap-x-4 gap-y-1 text-[15px] font-medium">
                <Link to="/" className="py-2 border-b border-[#E8EAE6]">Home</Link>
                <Link to="/expeditions" className="py-2 border-b border-[#E8EAE6]">Expeditions</Link>
                <Link to="/8000m-peaks" className="py-2 border-b border-[#E8EAE6]">8,000m Peaks</Link>
                <Link to="/peak-climbing" className="py-2 border-b border-[#E8EAE6]">6,000m–7,000m</Link>
                <Link to="/seven-summits" className="py-2 border-b border-[#E8EAE6]">Seven Summits</Link>
                <Link to="/trekking" className="py-2 border-b border-[#E8EAE6]">Trekking</Link>
                <Link to="/about" className="py-2 border-b border-[#E8EAE6]">About Us</Link>
                <Link to="/team" className="py-2 border-b border-[#E8EAE6]">Our Team</Link>
                <Link to="/safety" className="py-2 border-b border-[#E8EAE6]">Safety</Link>
                <Link to="/training" className="py-2 border-b border-[#E8EAE6]">Training</Link>
                <Link to="/gallery" className="py-2 border-b border-[#E8EAE6]">Gallery</Link>
                <Link to="/journal" className="py-2 border-b border-[#E8EAE6]">Journal</Link>
                <Link to="/faq" className="py-2 border-b border-[#E8EAE6]">FAQ</Link>
                <Link to="/contact" className="py-2 border-b border-[#E8EAE6]">Contact</Link>
              </div>
              <Link
                to="/enquire"
                className="menu-primary-action flex w-full items-center justify-center bg-[#171A18] py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#353535]"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Instant Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search expeditions and journal"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#171A18]/50 px-4 pt-20 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-3xl border border-[#DCE1DC] bg-[#F7F8F6] p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#E8EAE6] pb-4">
              <Search className="h-5 w-5 text-[#747A75]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mountains, regions, altitudes, or treks (e.g., Everest, 8,163m, Mustang)..."
                className="w-full bg-transparent text-[16px] text-[#171A18] placeholder:text-[#747A75] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 text-[#747A75] hover:text-[#171A18] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 max-h-[60vh] overflow-y-auto space-y-6">
              <div>
                <p className="mb-3 text-[12px] font-medium tracking-wider text-[#747A75]">
                  {query.trim() ? 'Matching Expeditions & Treks' : 'Featured Himalayan Objectives'}
                </p>
                {searchResults.expeditions.length === 0 ? (
                  <p className="text-[14px] text-[#747A75]">No mountains or treks match that search.</p>
                ) : (
                  <div className="divide-y divide-[#E8EAE6]">
                    {searchResults.expeditions.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/${item.routeBase}/${item.slug}`);
                        }}
                        className="flex w-full items-center justify-between py-3 px-2 text-left hover:bg-[#F7F8F6] transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="font-serif text-[19px] text-[#171A18]">{item.name}</p>
                          <p className="text-[13px] text-[#747A75]">
                            {item.location} · <span className="tabular-nums">{item.elevationDisplay}</span> · {item.durationDisplay}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#747A75]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {searchResults.articles.length > 0 && (
                <div className="border-t border-[#E8EAE6] pt-5">
                  <p className="mb-3 text-[12px] font-medium tracking-wider text-[#747A75]">Journal Dispatches</p>
                  <div className="space-y-2">
                    {searchResults.articles.map((article) => (
                      <button
                        key={article.slug}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/journal/${article.slug}`);
                        }}
                        className="block w-full text-left py-2 px-2 hover:bg-[#F7F8F6] transition-colors cursor-pointer"
                      >
                        <p className="text-[14px] font-medium text-[#171A18]">{article.title}</p>
                        <p className="text-[12px] text-[#747A75]">{article.category} · {article.readTime}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
