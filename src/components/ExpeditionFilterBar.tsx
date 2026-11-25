import { RotateCcw, Search } from 'lucide-react';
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
  onReset,
}: ExpeditionFilterBarProps) {
  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    difficulty !== 'all' ||
    duration !== 'all' ||
    altitude !== 'all' ||
    sortBy !== 'altitude-desc';

  return (
    <section
      aria-label="Filter and sort expeditions"
      className="border-b border-[#E8EAE6] bg-white"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-7 lg:px-10 lg:py-9">
        <div
          role="tablist"
          aria-label="Expedition category"
          className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.key)}
                className={`rounded-full border px-4 py-2.5 text-[12px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#263A30] bg-[#263A30] text-white shadow-sm'
                    : 'border-[#E8EAE6] bg-white text-[#4F5751] hover:border-[#8FA092] hover:bg-[#F7F8F6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] font-medium text-[#737B74]">
            Showing <span className="font-semibold text-[#171A18]">{resultCount}</span> of{' '}
            <span className="font-semibold text-[#171A18]">{totalCount}</span> expeditions
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 text-[12px] font-medium text-[#263A30] transition-colors hover:border-[#536B5B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        <div className="mt-5 rounded-2xl border border-[#E8EAE6] bg-[#F7F8F6] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <label
              htmlFor="expedition-search"
              className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#657067]"
            >
              Search Objectives
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747A75]"
                aria-hidden="true"
              />
              <input
                id="expedition-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Peak, region, or season..."
                className="w-full rounded-lg border border-[#E2E6E1] bg-white py-3 pl-10 pr-4 text-[13px] text-[#171A18] placeholder:text-[#89918A] shadow-sm shadow-black/[0.02] focus:border-[#536B5B] focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="filter-difficulty"
              className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#657067]"
            >
              Difficulty
            </label>
            <select
              id="filter-difficulty"
              value={difficulty}
              onChange={(e) => onDifficultyChange(e.target.value as DifficultyFilter)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E6E1] bg-white px-3 py-3 text-[13px] text-[#171A18] shadow-sm shadow-black/[0.02] focus:border-[#536B5B] focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10 cursor-pointer"
            >
              {DIFFICULTY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="filter-duration"
              className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#657067]"
            >
              Duration
            </label>
            <select
              id="filter-duration"
              value={duration}
              onChange={(e) => onDurationChange(e.target.value as DurationFilter)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E6E1] bg-white px-3 py-3 text-[13px] text-[#171A18] shadow-sm shadow-black/[0.02] focus:border-[#536B5B] focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10 cursor-pointer"
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="filter-altitude"
              className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#657067]"
            >
              Peak Altitude
            </label>
            <select
              id="filter-altitude"
              value={altitude}
              onChange={(e) => onAltitudeChange(e.target.value as AltitudeFilter)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E6E1] bg-white px-3 py-3 text-[13px] text-[#171A18] shadow-sm shadow-black/[0.02] focus:border-[#536B5B] focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10 cursor-pointer"
            >
              {ALTITUDE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="expedition-sort"
              className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#657067]"
            >
              Sort By
            </label>
            <select
              id="expedition-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as ExpeditionSortOption)}
              className="mt-1.5 w-full rounded-lg border border-[#D5DDD6] bg-white px-3 py-3 text-[13px] font-medium text-[#171A18] shadow-sm shadow-black/[0.02] focus:border-[#536B5B] focus:outline-none focus:ring-2 focus:ring-[#536B5B]/10 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        </div>

      </div>
    </section>
  );
}
