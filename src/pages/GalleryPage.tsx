import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Heart,
  LayoutDashboard,
  LayoutGrid,
  MapPin,
  Maximize2,
  Mountain,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { GALLERY_PHOTOS, type GalleryCategory } from '../data/editorial';
import { IMAGES } from '../data/images';
import { PortfolioHero } from '../components/PortfolioHero';
import { MediaImage } from '../components/MediaImage';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Mountains',
  'Expeditions',
  'Summit Moments',
  'Trekking',
  'Base Camps',
  'Sherpa Culture',
  'Behind the Scenes',
];

type ElevationFilter = 'all' | '8000' | '6000' | 'below6000';
type GallerySort = 'featured' | 'elevation' | 'title';
type WallLayout = 'mosaic' | 'grid';
type GalleryPhoto = (typeof GALLERY_PHOTOS)[number];

const PAGE_SIZE = 12;
const SAVED_KEY = 'summit-house:gallery-saved';
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const pad = (n: number) => String(n).padStart(2, '0');

function elevationNumber(value: string) {
  return Number(value.replace(/[^0-9.]/g, '')) || 0;
}

/** Card shape + the height ratio used to balance the mosaic columns. */
function aspectFor(photo: GalleryPhoto) {
  if (photo.aspect === 'portrait') return { cls: 'aspect-[4/5]', ratio: 1.25 };
  if (photo.aspect === 'tall') return { cls: 'aspect-[10/11]', ratio: 1.1 };
  if (photo.image === 'baseCamp' || photo.image === 'sevenSummits') return { cls: 'aspect-[6/5]', ratio: 5 / 6 };
  return { cls: 'aspect-[4/3]', ratio: 0.75 };
}

/** 1 / 2 / 3 columns by viewport width. */
function useColumnCount() {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const queries = [
      ['(min-width: 900px)', 3],
      ['(min-width: 560px)', 2],
    ] as const;
    const mqls = queries.map(([q]) => window.matchMedia(q));
    const update = () => {
      const hit = queries.findIndex((_, i) => mqls[i].matches);
      setCols(hit === -1 ? 1 : queries[hit][1]);
    };
    update();
    mqls.forEach((m) => m.addEventListener('change', update));
    return () => mqls.forEach((m) => m.removeEventListener('change', update));
  }, []);
  return cols;
}

function loadSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

/* ---------- Wall card ---------- */

function GalleryCard({
  photo,
  index,
  aspectClass,
  isSaved,
  delay,
  reduce,
  onOpen,
  onToggleSave,
}: {
  photo: GalleryPhoto;
  index: number;
  aspectClass: string;
  isSaved: boolean;
  delay: number;
  reduce: boolean;
  onOpen: () => void;
  onToggleSave: () => void;
}) {
  return (
    <motion.figure
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay: reduce ? 0 : delay, ease: EASE }}
      className={`group relative overflow-hidden rounded-[22px] bg-[#0B131B] shadow-[0_18px_50px_-36px_rgba(10,31,44,0.6)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-38px_rgba(10,31,44,0.75)] ${aspectClass}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${photo.title} in full-screen gallery`}
        className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CFE2EC]"
      >
        <MediaImage
          imageKey={photo.image}
          aspectClassName="h-full"
          className="h-full [&_img]:duration-[700ms] [&_img]:ease-out group-hover:[&_img]:scale-[1.045]"
          altOverride={photo.title}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111A]/85 via-[#07111A]/10 to-[#07111A]/20 transition-opacity duration-500 group-hover:opacity-95" />

        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#07131B]/45 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {photo.category}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold tabular-nums tracking-[0.16em] text-white/55">
                {pad(index + 1)}
              </p>
              <h3 className="mt-1 font-serif text-[22px] leading-[1.08] tracking-[-0.015em] sm:text-[24px]">
                {photo.title}
              </h3>
              <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {photo.location}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Mountain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {photo.elevation}
                </span>
              </p>
            </div>
            <span
              className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#152B38] opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100 group-focus-within:opacity-100 sm:grid"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </span>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={onToggleSave}
        aria-pressed={isSaved}
        aria-label={isSaved ? `Remove ${photo.title} from saved` : `Save ${photo.title}`}
        title={isSaved ? 'Saved' : 'Save'}
        className={`absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 focus-visible:!opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          isSaved
            ? 'border-white bg-white text-[#29495D]'
            : 'border-white/30 bg-[#07131B]/45 text-white hover:bg-white hover:text-[#29495D] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100'
        }`}
      >
        <Heart className="h-[18px] w-[18px]" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </motion.figure>
  );
}

/* ---------- Page ---------- */

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [elevationFilter, setElevationFilter] = useState<ElevationFilter>('all');
  const [sortOrder, setSortOrder] = useState<GallerySort>('featured');
  const [layout, setLayout] = useState<WallLayout>('mosaic');
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showTop, setShowTop] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const cols = useColumnCount();

  const visiblePhotos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = GALLERY_PHOTOS.filter((photo) => {
      const elevation = elevationNumber(photo.elevation);
      const matchesCategory = selectedCategory === 'All' || photo.category === selectedCategory;
      const matchesQuery = !normalizedQuery || [photo.title, photo.location, photo.category].some((value) => value.toLowerCase().includes(normalizedQuery));
      const matchesElevation = elevationFilter === 'all'
        || (elevationFilter === '8000' && elevation >= 8000)
        || (elevationFilter === '6000' && elevation >= 6000 && elevation < 8000)
        || (elevationFilter === 'below6000' && elevation < 6000);
      return matchesCategory && matchesQuery && matchesElevation;
    });

    if (sortOrder === 'elevation') return [...filtered].sort((a, b) => elevationNumber(b.elevation) - elevationNumber(a.elevation));
    if (sortOrder === 'title') return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    return filtered;
  }, [selectedCategory, query, elevationFilter, sortOrder]);

  const hasActiveFilters = selectedCategory !== 'All' || query.trim() !== '' || elevationFilter !== 'all' || sortOrder !== 'featured';

  const clearFilters = () => {
    setSelectedCategory('All');
    setQuery('');
    setElevationFilter('all');
    setSortOrder('featured');
    setLightboxIdx(null);
  };

  const categoryCounts = useMemo(() => {
    return CATEGORIES.reduce<Record<GalleryCategory, number>>((counts, category) => {
      counts[category] = category === 'All'
        ? GALLERY_PHOTOS.length
        : GALLERY_PHOTOS.filter((photo) => photo.category === category).length;
      return counts;
    }, {} as Record<GalleryCategory, number>);
  }, []);

  /* ----- wall data ----- */

  const savedSet = useMemo(() => new Set(saved), [saved]);
  const shown = useMemo(
    () => (savedOnly ? visiblePhotos.filter((p) => savedSet.has(p.id)) : visiblePhotos),
    [savedOnly, visiblePhotos, savedSet]
  );
  const rendered = useMemo(() => shown.slice(0, visibleCount), [shown, visibleCount]);

  const highest = useMemo(
    () =>
      shown.reduce<GalleryPhoto | null>(
        (best, p) => (!best || elevationNumber(p.elevation) > elevationNumber(best.elevation) ? p : best),
        null
      ),
    [shown]
  );
  const locationCount = useMemo(() => new Set(shown.map((p) => p.location)).size, [shown]);

  /* Mosaic: place each photo in the shortest column so reading order stays left → right */
  const columns = useMemo(() => {
    const heights = Array.from({ length: cols }, () => 0);
    const out: { photo: GalleryPhoto; index: number }[][] = Array.from({ length: cols }, () => []);
    rendered.forEach((photo, index) => {
      let target = 0;
      for (let i = 1; i < cols; i += 1) if (heights[i] < heights[target] - 0.001) target = i;
      out[target].push({ photo, index });
      heights[target] += aspectFor(photo).ratio + 0.03;
    });
    return out;
  }, [rendered, cols]);

  const lightboxItems: LightboxItem[] = shown.map((photo) => ({
    image: photo.image,
    title: photo.title,
    meta: `${photo.location} · ${photo.elevation}`,
    caption: IMAGES[photo.image].caption,
  }));

  const toggleSave = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      /* storage unavailable */
    }
  }, [saved]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, query, elevationFilter, sortOrder, savedOnly]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 1400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const savedCountInView = visiblePhotos.filter((p) => savedSet.has(p.id)).length;
  const wallKey = `${selectedCategory}-${query}-${elevationFilter}-${sortOrder}-${savedOnly}-${layout}`;

  return (
    <div className="bg-white text-[#171A18]">
      <PortfolioHero
        kicker="Visual Archive"
        title="Himalayan field gallery."
        description="An editorial record of high mountains, expedition life, remote approaches, and the Nepalese teams behind each journey."
        imageKey="everestDawn"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        stats={[
          { value: GALLERY_PHOTOS.length, label: 'Field photographs' },
          { value: CATEGORIES.length - 1, label: 'Archive themes' },
          { value: 'KTM', label: 'Curated in Kathmandu' },
        ]}
        imageEyebrow="From the Summit House archive"
        imageTitle="First light across Everest & Lhotse"
      />

      <section aria-label="Filter gallery" className="border-y border-[#DCE1DC] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-5 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] sm:p-8 lg:p-9">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Gallery archive</p>
                <h2 className="mt-3 font-serif text-[34px] leading-tight text-[#171A18]">Find a mountain perspective</h2>
              </div>
              <p className="max-w-xl text-[15px] leading-7 text-[#626A64]">Search the visual archive and narrow the collection by altitude, expedition theme, or photographic subject.</p>
            </div>

            <div className="mt-8 grid gap-3 border-b border-[#DCE1DC] pb-7 lg:grid-cols-[minmax(0,1fr)_230px_230px]">
              <label className="relative block">
                <span className="sr-only">Search gallery</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search mountains, locations, expeditions..."
                  className="min-h-14 w-full rounded-xl border border-[#D6E0E6] bg-[#F4F7F9] py-3 pl-12 pr-11 text-[15px] text-[#172A36] placeholder:text-[#87959E] transition-colors focus:border-[#607E91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#607E91]/15"
                />
                {query && <button type="button" aria-label="Clear gallery search" onClick={() => setQuery('')} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#697983] transition-colors hover:bg-[#E3EAF0] hover:text-[#172A36]"><X className="h-4 w-4" /></button>}
              </label>

              <label className="relative block">
                <span className="sr-only">Filter by elevation</span>
                <select value={elevationFilter} onChange={(event) => setElevationFilter(event.target.value as ElevationFilter)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  <option value="all">All elevations</option>
                  <option value="8000">8,000m and above</option>
                  <option value="6000">6,000m to 7,999m</option>
                  <option value="below6000">Below 6,000m</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>

              <label className="relative block">
                <span className="sr-only">Sort gallery</span>
                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as GallerySort)} className="min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15">
                  <option value="featured">Featured order</option>
                  <option value="elevation">Highest elevation</option>
                  <option value="title">Title A–Z</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
              </label>
            </div>

            <div className="pt-6">
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#697983]">Browse by theme</p>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedCategory(category);
                        setLightboxIdx(null);
                      }}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${active ? 'border-[#29495D] bg-[#29495D] text-white shadow-sm' : 'border-[#D6E0E6] bg-white text-[#52616A] hover:border-[#8295A1] hover:bg-[#F4F7F9]'}`}
                    >
                      {category}
                      <span className={`font-mono text-[11px] ${active ? 'text-white/70' : 'text-[#83929B]'}`}>{String(categoryCounts[category]).padStart(2, '0')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE1DC] pt-5 text-[14px]">
              <p className="text-[#697983]">Showing <span className="font-semibold text-[#172A36]">{visiblePhotos.length}</span> of {GALLERY_PHOTOS.length} photographs</p>
              {hasActiveFilters && <button type="button" onClick={clearFilters} className="rounded-full border border-[#C7D4DC] px-4 py-2 font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white">Clear all filters</button>}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GALLERY WALL ================= */}
      <main className="bg-white">
        <div className="mx-auto max-w-[1460px] px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
          {/* Wall toolbar */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">The wall</p>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.04] tracking-[-0.03em] text-[#142430] sm:text-[44px]">
                Field photographs
              </h2>
              <div className="mt-5 flex flex-wrap items-center gap-2" aria-live="polite">
                <span className="rounded-full bg-[#EAF1F5] px-3.5 py-1.5 text-[13px] font-semibold text-[#29495D]">
                  {shown.length} {shown.length === 1 ? 'photograph' : 'photographs'}
                </span>
                {highest && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5EA] px-3.5 py-1.5 text-[13px] text-[#52616A]">
                    <Mountain className="h-3.5 w-3.5 text-[#526C7D]" aria-hidden="true" />
                    Highest <span className="font-mono font-semibold tabular-nums text-[#142430]">{highest.elevation}</span>
                  </span>
                )}
                {locationCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5EA] px-3.5 py-1.5 text-[13px] text-[#52616A]">
                    <MapPin className="h-3.5 w-3.5 text-[#526C7D]" aria-hidden="true" />
                    {locationCount} {locationCount === 1 ? 'location' : 'locations'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Layout switch */}
              <div role="group" aria-label="Wall layout" className="inline-flex rounded-full border border-[#D6E0E6] bg-[#F4F7F9] p-1">
                {([
                  ['mosaic', 'Mosaic', LayoutDashboard],
                  ['grid', 'Grid', LayoutGrid],
                ] as const).map(([id, label, Icon]) => {
                  const active = layout === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setLayout(id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] ${
                        active ? 'bg-[#152B38] text-white shadow-sm' : 'text-[#52616A] hover:text-[#142430]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Saved */}
              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                aria-pressed={savedOnly}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                  savedOnly
                    ? 'border-[#29495D] bg-[#29495D] text-white'
                    : 'border-[#C7D4DC] bg-white text-[#29495D] hover:border-[#29495D]'
                }`}
              >
                <Heart className="h-4 w-4" fill={savedOnly ? 'currentColor' : 'none'} aria-hidden="true" />
                Saved
                <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${savedOnly ? 'bg-white/20 text-white' : 'bg-[#EAF1F5] text-[#526C7D]'}`}>
                  {saved.length}
                </span>
              </button>

              {/* Open viewer */}
              {shown.length > 0 && (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(0)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#152B38] px-5 text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  Open viewer
                </button>
              )}
            </div>
          </div>

          {/* Wall */}
          {shown.length > 0 ? (
            <motion.div
              key={wallKey}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="mt-10"
            >
              {layout === 'mosaic' ? (
                <div className="flex items-start gap-3 sm:gap-4">
                  {columns.map((column, ci) => (
                    <div key={ci} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
                      {column.map(({ photo, index }, row) => (
                        <GalleryCard
                          key={photo.id}
                          photo={photo}
                          index={index}
                          aspectClass={aspectFor(photo).cls}
                          isSaved={savedSet.has(photo.id)}
                          delay={Math.min(row, 3) * 0.05 + ci * 0.05}
                          reduce={Boolean(shouldReduceMotion)}
                          onOpen={() => setLightboxIdx(index)}
                          onToggleSave={() => toggleSave(photo.id)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                  {rendered.map((photo, index) => (
                    <GalleryCard
                      key={photo.id}
                      photo={photo}
                      index={index}
                      aspectClass="aspect-[4/3]"
                      isSaved={savedSet.has(photo.id)}
                      delay={(index % cols) * 0.06}
                      reduce={Boolean(shouldReduceMotion)}
                      onOpen={() => setLightboxIdx(index)}
                      onToggleSave={() => toggleSave(photo.id)}
                    />
                  ))}
                </div>
              )}

              {/* Load more / end of archive */}
              {shown.length > rendered.length ? (
                <div className="mt-14 flex flex-col items-center gap-5 text-center">
                  <div>
                    <p className="text-[14px] text-[#697983]">
                      Showing <span className="font-semibold text-[#172A36]">{rendered.length}</span> of {shown.length} photographs
                    </p>
                    <div className="mx-auto mt-3 h-1 w-48 overflow-hidden rounded-full bg-[#DCE5EA]">
                      <div
                        className="h-full rounded-full bg-[#29495D] transition-[width] duration-500"
                        style={{ width: `${(rendered.length / shown.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-7 text-[14px] font-semibold text-[#29495D] transition-all hover:-translate-y-0.5 hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                  >
                    Load more photographs
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                shown.length > PAGE_SIZE && (
                  <div className="mt-14 flex items-center justify-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#83929B]">
                    <span className="h-px w-10 bg-[#D6E0E6]" aria-hidden="true" />
                    End of the archive
                    <span className="h-px w-10 bg-[#D6E0E6]" aria-hidden="true" />
                  </div>
                )
              )}
            </motion.div>
          ) : (
            <div className="mt-10 rounded-[28px] border border-dashed border-[#B9C8D1] bg-[#F9FBFC] px-6 py-20 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#EAF1F5] text-[#29495D]">
                {savedOnly && savedCountInView === 0 && saved.length === 0 ? (
                  <Heart className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Search className="h-6 w-6" aria-hidden="true" />
                )}
              </span>
              <p className="mt-6 font-serif text-[30px] text-[#172A36]">
                {savedOnly ? 'No saved photographs here' : 'No photographs found'}
              </p>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-[#697983]">
                {savedOnly
                  ? 'Tap the heart on any photograph to keep it. Your saved picks stay on this device.'
                  : 'Try another search term, elevation, or archive theme.'}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {savedOnly && (
                  <button
                    type="button"
                    onClick={() => setSavedOnly(false)}
                    className="rounded-full border border-[#C7D4DC] bg-white px-5 py-3 text-[14px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white"
                  >
                    Show all photographs
                  </button>
                )}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-full bg-[#29495D] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#2D4859]"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#152B38]/90 text-white shadow-[0_16px_40px_-16px_rgba(10,31,44,0.8)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2D4859] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}