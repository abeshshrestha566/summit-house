import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import type { Expedition, ExpeditionCategory } from '../data/expeditions';

export type CategoryFilter = 'all' | ExpeditionCategory;
export type DifficultyFilter =
  | 'all'
  | 'extreme'
  | 'technical-iv'
  | 'technical-iii'
  | 'glaciated-ii'
  | 'trek-strenuous'
  | 'trek-moderate';
export type DurationFilter = 'all' | 'under-18' | '18-35' | '36-plus';
export type AltitudeFilter = 'all' | '8000-plus' | '6000-7999' | 'under-6000';
export type ExpeditionSortOption =
  | 'altitude-desc'
  | 'altitude-asc'
  | 'duration-desc'
  | 'duration-asc'
  | 'difficulty-desc'
  | 'difficulty-asc'
  | 'name-asc';

export const CATEGORY_TABS: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All Objectives' },
  { key: '8000m', label: '8,000m Expeditions' },
  { key: '7000m', label: '7,000m Expeditions' },
  { key: '6000m', label: '6,000m Expeditions' },
  { key: 'seven-summits', label: 'Seven Summits' },
  { key: 'international', label: 'International Expeditions' },
  { key: 'private', label: 'Private Expeditions' },
  { key: 'trekking', label: 'Himalayan Trekking' },
];

export const DIFFICULTY_OPTIONS: { value: DifficultyFilter; label: string }[] = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'extreme', label: 'Grade V–VI (Extreme)' },
  { value: 'technical-iv', label: 'Technical Grade IV' },
  { value: 'technical-iii', label: 'Technical Grade III' },
  { value: 'glaciated-ii', label: 'Glaciated Grade II' },
  { value: 'trek-strenuous', label: 'Strenuous High-Altitude Trek' },
  { value: 'trek-moderate', label: 'Moderate-to-Challenging Trek' },
];

export const DURATION_OPTIONS: { value: DurationFilter; label: string }[] = [
  { value: 'all', label: 'Any Duration' },
  { value: 'under-18', label: 'Under 18 Days' },
  { value: '18-35', label: '18 – 35 Days' },
  { value: '36-plus', label: '36+ Days' },
];

export const ALTITUDE_OPTIONS: { value: AltitudeFilter; label: string }[] = [
  { value: 'all', label: 'All Altitudes' },
  { value: '8000-plus', label: '8,000m+ (Eight-Thousanders)' },
  { value: '6000-7999', label: '6,000m – 7,999m' },
  { value: 'under-6000', label: 'Under 6,000m' },
];

export const SORT_OPTIONS: { value: ExpeditionSortOption; label: string }[] = [
  { value: 'altitude-desc', label: 'Peak Altitude: Highest First' },
  { value: 'altitude-asc', label: 'Peak Altitude: Lowest First' },
  { value: 'duration-desc', label: 'Duration: Longest First' },
  { value: 'duration-asc', label: 'Duration: Shortest First' },
  { value: 'difficulty-desc', label: 'Difficulty: Most Technical First' },
  { value: 'difficulty-asc', label: 'Difficulty: Entry & Trek First' },
  { value: 'name-asc', label: 'Alphabetical: A – Z' },
];

const DIFFICULTY_RANK: Record<Expedition['difficulty'], number> = {
  'Alpine Grade V–VI (Extreme)': 6,
  'Technical Alpine Grade IV': 5,
  'Technical Alpine Grade III': 4,
  'Glaciated Alpine Grade II': 3,
  'Strenuous High-Altitude Trek': 2,
  'Moderate-to-Challenging Trek': 1,
};

function matchesDifficulty(exp: Expedition, filter: DifficultyFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'extreme') return exp.difficulty === 'Alpine Grade V–VI (Extreme)';
  if (filter === 'technical-iv') return exp.difficulty === 'Technical Alpine Grade IV';
  if (filter === 'technical-iii') return exp.difficulty === 'Technical Alpine Grade III';
  if (filter === 'glaciated-ii') return exp.difficulty === 'Glaciated Alpine Grade II';
  if (filter === 'trek-strenuous') return exp.difficulty === 'Strenuous High-Altitude Trek';
  return exp.difficulty === 'Moderate-to-Challenging Trek';
}

function matchesDuration(exp: Expedition, filter: DurationFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'under-18') return exp.durationDays < 18;
  if (filter === '18-35') return exp.durationDays >= 18 && exp.durationDays <= 35;
  return exp.durationDays >= 36;
}

function matchesAltitude(exp: Expedition, filter: AltitudeFilter): boolean {
  if (filter === 'all') return true;
  if (filter === '8000-plus') return exp.elevationMeters >= 8000;
  if (filter === '6000-7999') return exp.elevationMeters >= 6000 && exp.elevationMeters < 8000;
  return exp.elevationMeters < 6000;
}

export function filterAndSortExpeditions(
  expeditions: Expedition[],
  params: {
    category: CategoryFilter;
    searchQuery: string;
    difficulty: DifficultyFilter;
    duration: DurationFilter;
    altitude: AltitudeFilter;
    sortBy: ExpeditionSortOption;
  }
): Expedition[] {
  const q = params.searchQuery.trim().toLowerCase();

  const filtered = expeditions.filter((exp) => {
    const matchesCat =
      params.category === 'all' ? true : exp.categories.includes(params.category);
    const matchesQuery =
      !q ||
      exp.name.toLowerCase().includes(q) ||
      exp.location.toLowerCase().includes(q) ||
      exp.region.toLowerCase().includes(q) ||
      exp.bestSeason.toLowerCase().includes(q) ||
      exp.difficulty.toLowerCase().includes(q);
    return (
      matchesCat &&
      matchesQuery &&
      matchesDifficulty(exp, params.difficulty) &&
      matchesDuration(exp, params.duration) &&
      matchesAltitude(exp, params.altitude)
    );
  });

  return [...filtered].sort((a, b) => {
    switch (params.sortBy) {
      case 'altitude-desc':
        return b.elevationMeters - a.elevationMeters;
      case 'altitude-asc':
        return a.elevationMeters - b.elevationMeters;
      case 'duration-desc':
        return b.durationDays - a.durationDays || b.elevationMeters - a.elevationMeters;
      case 'duration-asc':
        return a.durationDays - b.durationDays || a.elevationMeters - b.elevationMeters;
      case 'difficulty-desc':
        return (
          DIFFICULTY_RANK[b.difficulty] - DIFFICULTY_RANK[a.difficulty] ||
          b.elevationMeters - a.elevationMeters
        );
      case 'difficulty-asc':
        return (
          DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] ||
          a.elevationMeters - b.elevationMeters
        );
      case 'name-asc':
      default:
        return a.name.localeCompare(b.name);
    }
  });
}

interface ExpeditionFilterBarProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  difficulty: DifficultyFilter;
  onDifficultyChange: (value: DifficultyFilter) => void;
  duration: DurationFilter;
  onDurationChange: (value: DurationFilter) => void;
  altitude: AltitudeFilter;
  onAltitudeChange: (value: AltitudeFilter) => void;
  sortBy: ExpeditionSortOption;
  onSortChange: (value: ExpeditionSortOption) => void;
  resultCount: number;
  totalCount: number;
  categoryCounts: Record<CategoryFilter, number>;
  onReset: () => void;
}

export function ExpeditionFilterBar({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  difficulty,
  onDifficultyChange,
  duration,
  onDurationChange,
  altitude,
  onAltitudeChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  categoryCounts,
  onReset,
}: ExpeditionFilterBarProps) {
  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    difficulty !== 'all' ||
    duration !== 'all' ||
    altitude !== 'all' ||
    sortBy !== 'altitude-desc';

  const selectClassName = 'min-h-14 w-full appearance-none rounded-xl border border-[#D6E0E6] bg-white px-4 pr-10 text-[14px] font-medium text-[#29495D] transition-colors focus:border-[#607E91] focus:outline-none focus:ring-2 focus:ring-[#607E91]/15 cursor-pointer';

  return (
    <section aria-label="Filter and sort expeditions" className="border-b border-[#DCE1DC] bg-[#F4F7F9]">
      <div className="mx-auto max-w-[1360px] px-3 py-5 min-[390px]:px-4 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        <div className="rounded-[18px] border border-[#D6E0E6] bg-white p-4 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] min-[390px]:p-5 sm:rounded-[24px] sm:p-8 lg:p-9">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Expedition portfolio</p>
              <h2 className="mt-2 font-serif text-[30px] leading-tight text-[#171A18] sm:mt-3 sm:text-[34px]">Find your next objective</h2>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-[#626A64]">Search and compare expeditions by technical grade, duration, altitude, and objective type.</p>
          </div>

          <div className="mt-6 grid gap-3 border-b border-[#DCE1DC] pb-6 sm:mt-8 md:grid-cols-2 xl:grid-cols-[minmax(250px,1.35fr)_1fr_0.82fr_1fr_1.2fr] xl:pb-7">
            <label className="block">
              <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#697983]">Search objectives</span>
              <span className="relative block">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
                <input id="expedition-search" type="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Peak, region, or season..." className="min-h-14 w-full rounded-xl border border-[#D6E0E6] bg-[#F4F7F9] py-3 pl-12 pr-11 text-[15px] text-[#172A36] placeholder:text-[#87959E] transition-colors focus:border-[#607E91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#607E91]/15" />
                {searchQuery && <button type="button" aria-label="Clear expedition search" onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#697983] transition-colors hover:bg-[#E3EAF0] hover:text-[#172A36]"><X className="h-4 w-4" /></button>}
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#697983]">Difficulty</span>
              <span className="relative block"><select value={difficulty} onChange={(event) => onDifficultyChange(event.target.value as DifficultyFilter)} className={selectClassName}>{DIFFICULTY_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" /></span>
            </label>

            <label className="block">
              <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#697983]">Duration</span>
              <span className="relative block"><select value={duration} onChange={(event) => onDurationChange(event.target.value as DurationFilter)} className={selectClassName}>{DURATION_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" /></span>
            </label>

            <label className="block">
              <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#697983]">Peak altitude</span>
              <span className="relative block"><select value={altitude} onChange={(event) => onAltitudeChange(event.target.value as AltitudeFilter)} className={selectClassName}>{ALTITUDE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" /></span>
            </label>

            <label className="block md:col-span-2 xl:col-span-1">
              <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#697983]">Sort by</span>
              <span className="relative block"><select value={sortBy} onChange={(event) => onSortChange(event.target.value as ExpeditionSortOption)} className={selectClassName}>{SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" /></span>
            </label>
          </div>

          <div className="pt-6">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#697983]">Browse by objective</p>
            <div role="tablist" aria-label="Expedition category" className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] min-[390px]:-mx-5 min-[390px]:px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                return <button key={tab.key} type="button" role="tab" aria-selected={isActive} onClick={() => onCategoryChange(tab.key)} className={`inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 sm:px-5 sm:text-[14px] ${isActive ? 'border-[#29495D] bg-[#29495D] text-white shadow-sm' : 'border-[#D6E0E6] bg-white text-[#52616A] hover:border-[#8295A1] hover:bg-[#F4F7F9]'}`}>{tab.label}<span className={`font-mono text-[11px] ${isActive ? 'text-white/70' : 'text-[#83929B]'}`}>{String(categoryCounts[tab.key]).padStart(2, '0')}</span></button>;
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE1DC] pt-5 text-[14px]">
            <p className="text-[#697983]">Showing <span className="font-semibold text-[#172A36]">{resultCount}</span> of {totalCount} expeditions</p>
            {hasActiveFilters && <button type="button" onClick={onReset} className="rounded-full border border-[#C7D4DC] px-4 py-2 font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white">Clear all filters</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
