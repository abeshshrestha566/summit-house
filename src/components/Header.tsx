import { useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Mountain, Search, X } from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditions';
import { JOURNAL_ARTICLES } from '../data/editorial';
import { MediaImage } from './MediaImage';

type MegaMenuKey = 'expeditions' | 'trekking' | 'peaks' | 'about' | null;

/* -------------------------------------------------------------------------- */
/*  Mega menu content (same links and copy as before, now data-driven so every */
/*  link and card shares one hover behaviour)                                  */
/* -------------------------------------------------------------------------- */

type MenuLinkItem = { to: string; label: string };
type MenuColumn = {
  title: string;
  span: string;
  links: MenuLinkItem[];
  grid?: boolean;
  compact?: boolean;
};
type FeatureItem = {
  to: string;
  imageKey: ComponentProps<typeof MediaImage>['imageKey'];
  title: string;
  meta: string;
};
type MenuConfig = {
  columns: MenuColumn[];
  right: { span: string; features?: FeatureItem[]; consultation?: boolean };
};

const MENUS: Record<Exclude<MegaMenuKey, null>, MenuConfig> = {
  expeditions: {
    columns: [
      {
        title: 'Expedition Collections',
        span: 'col-span-3',
        links: [
          { to: '/expeditions', label: 'All Expeditions' },
          { to: '/8000m-peaks', label: 'All 14 Eight-Thousanders' },
          { to: '/seven-summits', label: 'Seven Summits Programme' },
          { to: '/peak-climbing', label: '6,000m – 7,000m Technical Climbs' },
          { to: '/expeditions?category=private', label: 'Private Custom Ascents' },
        ],
      },
      {
        title: 'Flagship 8,000m Peaks',
        span: 'col-span-4',
        grid: true,
        compact: true,
        links: [
          { to: '/expeditions/everest', label: 'Mount Everest · 8,848.86m' },
          { to: '/expeditions/k2', label: 'K2 · 8,611m' },
          { to: '/expeditions/kangchenjunga', label: 'Kangchenjunga · 8,586m' },
          { to: '/expeditions/lhotse', label: 'Lhotse · 8,516m' },
          { to: '/expeditions/makalu', label: 'Makalu · 8,485m' },
          { to: '/expeditions/manaslu', label: 'Manaslu · 8,163m' },
          { to: '/expeditions/dhaulagiri', label: 'Dhaulagiri I · 8,167m' },
          { to: '/expeditions/annapurna-i', label: 'Annapurna I · 8,091m' },
        ],
      },
    ],
    right: {
      span: 'col-span-5',
      features: [
        { to: '/expeditions/everest', imageKey: 'everestDawn', title: 'Mount Everest · South Col', meta: '8,848.86m · 60 Days · Spring' },
        { to: '/expeditions/manaslu', imageKey: 'manasluMassif', title: 'Manaslu · True Summit', meta: '8,163m · 42 Days · Autumn' },
      ],
    },
  },
  trekking: {
    columns: [
      {
        title: 'Himalayan Regions',
        span: 'col-span-3',
        links: [
          { to: '/trekking', label: 'All Himalayan Treks' },
          { to: '/trekking/everest-base-camp', label: 'Everest Base Camp · 5,545m' },
          { to: '/trekking/everest-three-passes', label: 'Everest Three Passes · 5,535m' },
          { to: '/trekking/gokyo-lakes', label: 'Gokyo Lakes & Gokyo Ri · 5,357m' },
        ],
      },
      {
        title: 'Classic & Restricted Trails',
        span: 'col-span-4',
        compact: true,
        links: [
          { to: '/trekking/annapurna-base-camp', label: 'Annapurna Base Camp · 4,130m' },
          { to: '/trekking/annapurna-circuit', label: 'Annapurna Circuit · 5,416m' },
          { to: '/trekking/manaslu-circuit', label: 'Manaslu Circuit · 5,106m' },
          { to: '/trekking/upper-mustang', label: 'Upper Mustang · Forbidden Lo' },
          { to: '/trekking/langtang-valley', label: 'Langtang Valley · 4,984m' },
          { to: '/trekking/kanchenjunga-base-camp', label: 'Kanchenjunga Base Camp · 5,143m' },
        ],
      },
    ],
    right: {
      span: 'col-span-5',
      features: [
        { to: '/trekking/everest-base-camp', imageKey: 'khumbuTrail', title: 'Everest Base Camp', meta: 'Khumbu Valley · 14 Days' },
        { to: '/trekking/everest-three-passes', imageKey: 'baseCamp', title: 'Everest Three Passes', meta: 'High Alpine Loop · 20 Days' },
      ],
    },
  },
  peaks: {
    columns: [
      {
        title: 'Alpine Tiers',
        span: 'col-span-3',
        links: [
          { to: '/peak-climbing', label: 'All 6,000m – 7,000m Peaks' },
          { to: '/training', label: 'Training & Preparation' },
          { to: '/safety', label: 'Safety & Operations' },
        ],
      },
      {
        title: 'Nepalese Climbing Objectives',
        span: 'col-span-4',
        grid: true,
        compact: true,
        links: [
          { to: '/expeditions/ama-dablam', label: 'Ama Dablam · 6,812m' },
          { to: '/expeditions/himlung-himal', label: 'Himlung Himal · 7,126m' },
          { to: '/expeditions/baruntse', label: 'Baruntse · 7,129m' },
          { to: '/expeditions/mera-peak', label: 'Mera Peak · 6,476m' },
          { to: '/expeditions/island-peak', label: 'Island Peak · 6,189m' },
          { to: '/expeditions/lobuche-east', label: 'Lobuche East · 6,119m' },
          { to: '/expeditions/chulu-east', label: 'Chulu East · 6,584m' },
          { to: '/expeditions/pisang-peak', label: 'Pisang Peak · 6,091m' },
        ],
      },
    ],
    right: {
      span: 'col-span-5',
      features: [
        { to: '/expeditions/ama-dablam', imageKey: 'amaDablam', title: 'Ama Dablam · Southwest Ridge', meta: '6,812m · Technical Grade IV' },
        { to: '/expeditions/lobuche-east', imageKey: 'sherpaRidge', title: 'Lobuche East', meta: '6,119m · Technical Grade III' },
      ],
    },
  },
  about: {
    columns: [
      {
        title: 'Summit House',
        span: 'col-span-4',
        links: [
          { to: '/about', label: 'Our Story & Philosophy' },
          { to: '/team', label: 'Our Team & Sherpa Guides' },
          { to: '/safety', label: 'Safety & Responsibility' },
          { to: '/training', label: 'Training & Preparation' },
        ],
      },
      {
        title: 'Resources & Archive',
        span: 'col-span-4',
        links: [
          { to: '/gallery', label: 'Visual Archive & Gallery' },
          { to: '/faq', label: 'Frequently Asked Questions' },
        ],
      },
    ],
    right: { span: 'col-span-4', consultation: true },
  },
};

/* -------------------------------------------------------------------------- */
/*  Hover building blocks                                                      */
/* -------------------------------------------------------------------------- */

/** Menu link: label glides right, arrow slides in, sibling links dim while one is hovered. */
function MenuLink({ to, children, compact }: { to: string; children: ReactNode; compact?: boolean }) {
  return (
    <Link
      to={to}
      className={`group/link flex items-center gap-2 rounded-sm py-1 text-[#171A18] transition-[color,opacity] duration-200 group-hover/list:opacity-55 hover:!opacity-100 hover:text-[#536B5B] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#597184] ${
        compact ? 'text-[14px]' : 'text-[15px]'
      }`}
    >
      <span className="transition-transform duration-200 ease-out group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1">
        {children}
      </span>
      <ArrowRight
        className="h-3.5 w-3.5 -translate-x-2 opacity-0 transition-all duration-200 ease-out group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Feature card: border and surface respond, image eases in slowly inside its frame. */
function FeatureCard({ to, imageKey, title, meta }: FeatureItem) {
  return (
    <Link
      to={to}
      className="menu-feature-card group/card block border border-[#DCE1DC] bg-white/90 p-3 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#B5A58B] hover:bg-white hover:shadow-[0_18px_34px_-22px_rgba(12,31,44,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#597184]"
    >
      <div className="mb-3 overflow-hidden [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover/card:[&_img]:scale-[1.04]">
        <MediaImage imageKey={imageKey} aspectClassName="aspect-[4/3]" />
      </div>
      <p className="font-serif text-[18px] text-[#171A18] transition-colors duration-200 group-hover/card:text-[#536B5B]">
        {title}
      </p>
      <p className="text-[12px] text-[#747A75]">{meta}</p>
    </Link>
  );
}

/** Top-bar label with an underline that draws in on hover and stays while its menu is open or its section is active. */
function NavLabel({ children, on }: { children: ReactNode; on?: boolean }) {
  return (
    <span className="relative inline-block py-1">
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-300 ease-out ${
          on ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
        }`}
      />
    </span>
  );
}

export function Header() {
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hoverTimer = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const isDarkHeroRoute =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname === '/contact' ||
    location.pathname === '/enquire' ||
    /^\/expeditions\/[^/]+$/.test(location.pathname) ||
    /^\/trekking\/[^/]+$/.test(location.pathname);

  const isPanelOpen = openMenu !== null || mobileOpen;
  const isTransparent = isDarkHeroRoute && !isScrolled && !isPanelOpen;

  /* Hover intent: a short delay before the first open, instant switching between
     menus, and a grace period on leave so a slightly off-path cursor doesn't close it. */
  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  const openWithIntent = (key: Exclude<MegaMenuKey, null>) => {
    clearHoverTimer();
    if (openMenu !== null) {
      setOpenMenu(key);
    } else {
      hoverTimer.current = window.setTimeout(() => setOpenMenu(key), 90);
    }
  };

  const closeWithDelay = () => {
    clearHoverTimer();
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  useEffect(() => clearHoverTimer, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    clearHoverTimer();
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
    clearHoverTimer();
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const isMenuPathActive = (key: Exclude<MegaMenuKey, null>) => {
    const path = location.pathname;
    if (key === 'expeditions') return path.startsWith('/expeditions') || path.startsWith('/8000m-peaks') || path.startsWith('/seven-summits');
    if (key === 'trekking') return path.startsWith('/trekking');
    if (key === 'peaks') return path.startsWith('/peak-climbing');
    return ['/about', '/team', '/safety', '/training', '/gallery', '/faq'].some((route) => path.startsWith(route));
  };

  const fade = shouldReduceMotion ? 0 : 0.14;
  const activeMenu = openMenu ? MENUS[openMenu] : null;

  const topLinkClass = `group/nav flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
    isTransparent ? 'text-white/90 hover:text-white' : 'text-[#263944] hover:text-[#0E202B]'
  }`;

  return (
    <>
      {/* Soft scrim behind the open menu; never intercepts the pointer */}
      <AnimatePresence>
        {openMenu !== null && (
          <motion.div
            key="menu-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="pointer-events-none fixed inset-0 z-30 hidden bg-[#0E202B]/25 lg:block"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        onMouseEnter={clearHoverTimer}
        onMouseLeave={closeWithDelay}
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow,color] duration-300 ${
          isDarkHeroRoute ? '-mb-[74px]' : ''
        } ${
          isTransparent
            ? 'border-b border-white/10 bg-transparent text-white'
            : isPanelOpen
              ? 'border-b border-transparent bg-menu-texture text-[#152733] shadow-[0_24px_48px_-24px_rgba(12,31,44,0.3)]'
              : 'border-b border-[#D7E0E6] bg-[#F8FAFB]/92 text-[#152733] shadow-[0_10px_32px_-22px_rgba(12,31,44,0.34)] backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between gap-4 px-6 lg:px-10">
          {/* Zone 1: Alpine wordmark */}
          <Link
            to="/"
            className={`group flex items-center gap-3 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#597184] ${
              isTransparent ? 'text-white' : 'text-[#152733]'
            }`}
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              isTransparent
                ? 'border-white/30 bg-white/[0.07] group-hover:border-white/60'
                : 'border-[#CBD6DE] bg-white group-hover:border-[#7F939F]'
            }`}>
              <Mountain className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[22px] font-medium leading-none tracking-[-0.02em]">Summit House</span>
              <span className={`mt-1 hidden font-mono text-[10px] font-medium tracking-[0.18em] uppercase sm:block ${
                isTransparent ? 'text-white/60' : 'text-[#667985]'
              }`}>Everest &amp; Himalaya</span>
            </span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[14px] font-semibold tracking-[0.025em]"
          >
            <Link
              to="/"
              onMouseEnter={closeWithDelay}
              aria-current={location.pathname === '/' ? 'page' : undefined}
              className={topLinkClass}
            >
              <NavLabel on={location.pathname === '/'}>Home</NavLabel>
            </Link>

            {(
              [
                { key: 'expeditions', label: 'Expeditions' },
                { key: 'trekking', label: 'Trekking' },
                { key: 'peaks', label: 'Peak Climbing' },
                { key: 'about', label: 'About Us' },
              ] as const
            ).map((navItem) => {
              const isOpen = openMenu === navItem.key;
              return (
                <button
                  key={navItem.key}
                  type="button"
                  onMouseEnter={() => openWithIntent(navItem.key)}
                  onClick={() => toggleMenu(navItem.key)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  data-active={isOpen || isMenuPathActive(navItem.key) || undefined}
                  className={`${topLinkClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#597184] rounded-sm`}
                >
                  <NavLabel on={isOpen || isMenuPathActive(navItem.key)}>{navItem.label}</NavLabel>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isTransparent ? 'text-white/65' : 'text-[#71838E]'
                    } ${isOpen ? 'rotate-180' : 'group-hover/nav:translate-y-0.5'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            <Link
              to="/journal"
              onMouseEnter={closeWithDelay}
              aria-current={location.pathname.startsWith('/journal') ? 'page' : undefined}
              className={topLinkClass}
            >
              <NavLabel on={location.pathname.startsWith('/journal')}>Journal</NavLabel>
            </Link>
          </nav>

          {/* Zone 3: Search + Primary Action */}
          <div className="flex items-center gap-3 shrink-0" onMouseEnter={closeWithDelay}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search expeditions, peaks, and journal"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isTransparent
                  ? 'border-white/20 bg-white/[0.04] text-white/85 hover:border-white/50 hover:bg-white/[0.1] hover:text-white'
                  : 'border-[#D4DDE3] bg-white text-[#5F7482] hover:border-[#8EA0AB] hover:text-[#152733]'
              }`}
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <Link
              to="/enquire"
              className={`hidden sm:inline-flex min-h-10 items-center rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'bg-white text-[#152733] hover:bg-[#DCE6EC] hover:text-[#0B1B25]'
                  : 'bg-[#152733] text-white hover:bg-[#2C4352]'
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

        {/* Desktop Mega Menu: one panel that shares the header's background, content cross-fades between menus */}
        <AnimatePresence>
          {activeMenu && openMenu && (
            <motion.div
              key="mega-panel"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block border-t border-[#152733]/10 text-[#171A18]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={openMenu}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: fade }}
                >
                  <div className="menu-mega-grid mx-auto grid max-w-[1360px] grid-cols-12 gap-12 px-10 py-9">
                    {activeMenu.columns.map((col, index) => (
                      <div
                        key={col.title}
                        className={`${col.span} space-y-3 ${index > 0 ? 'border-l border-[#152733]/10 pl-8' : ''}`}
                      >
                        <p className="text-[12px] font-medium tracking-wider text-[#747A75]">{col.title}</p>
                        <ul
                          className={`group/list ${
                            col.grid ? 'grid grid-cols-2 gap-x-6 gap-y-0.5' : 'space-y-0.5'
                          }`}
                        >
                          {col.links.map((link) => (
                            <li key={link.to}>
                              <MenuLink to={link.to} compact={col.compact}>
                                {link.label}
                              </MenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {activeMenu.right.features && (
                      <div className={`${activeMenu.right.span} grid grid-cols-2 gap-6`}>
                        {activeMenu.right.features.map((feature) => (
                          <FeatureCard key={feature.to} {...feature} />
                        ))}
                      </div>
                    )}

                    {activeMenu.right.consultation && (
                      <div
                        className={`menu-consultation-card group/cta ${activeMenu.right.span} border border-[#DCE1DC] bg-white/90 p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#B5A58B] hover:bg-white hover:shadow-[0_18px_34px_-22px_rgba(12,31,44,0.38)]`}
                      >
                        <p className="font-serif text-[20px] text-[#171A18]">Direct Kathmandu Consultation</p>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                          Speak directly with our Lazimpat expedition operations desk for custom itineraries, permits, and pre-season readiness reviews.
                        </p>
                        <Link
                          to="/enquire"
                          className="mt-4 inline-flex items-center gap-2 rounded-sm text-[13px] font-medium text-[#536B5B] transition-colors hover:text-[#171A18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#597184]"
                        >
                          <span>Request Expedition Dossier</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/cta:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Drawer (inherits the header background) */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#152733]/10 text-[#171A18] px-6 py-6 max-h-[82vh] overflow-y-auto">
            <div className="space-y-5">
              <div className="menu-mobile-links grid grid-cols-2 gap-x-4 gap-y-1 text-[15px] font-medium">
                {[
                  ['/', 'Home'],
                  ['/expeditions', 'Expeditions'],
                  ['/8000m-peaks', '8,000m Peaks'],
                  ['/peak-climbing', '6,000m–7,000m'],
                  ['/seven-summits', 'Seven Summits'],
                  ['/trekking', 'Trekking'],
                  ['/about', 'About Us'],
                  ['/team', 'Our Team'],
                  ['/safety', 'Safety'],
                  ['/training', 'Training'],
                  ['/gallery', 'Gallery'],
                  ['/journal', 'Journal'],
                  ['/faq', 'FAQ'],
                ].map(([to, label]) => (
                  <Link
                    key={to}
                    to={to}
                    className="border-b border-[#152733]/10 py-2 transition-[color,padding] duration-200 hover:pl-1 hover:text-[#536B5B] active:text-[#536B5B]"
                  >
                    {label}
                  </Link>
                ))}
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