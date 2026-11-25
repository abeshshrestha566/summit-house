import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EXPEDITIONS } from '../data/expeditions';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { IMAGES } from '../data/images';
import {
  CATEGORY_TABS,
  ExpeditionFilterBar,
  filterAndSortExpeditions,
  type AltitudeFilter,
  type CategoryFilter,
  type DifficultyFilter,
  type DurationFilter,
  type ExpeditionSortOption,
} from '../components/ExpeditionFilterBar';

export function ExpeditionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as CategoryFilter) || 'all';
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(
    CATEGORY_TABS.some((t) => t.key === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [duration, setDuration] = useState<DurationFilter>('all');
  const [altitude, setAltitude] = useState<AltitudeFilter>('all');
  const [sortBy, setSortBy] = useState<ExpeditionSortOption>('altitude-desc');

  useEffect(() => {
    const paramCat = searchParams.get('category') as CategoryFilter | null;
    if (paramCat && CATEGORY_TABS.some((t) => t.key === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (tab: CategoryFilter) => {
    setActiveCategory(tab);
    if (tab === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: tab });
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setDifficulty('all');
    setDuration('all');
    setAltitude('all');
    setSortBy('altitude-desc');
    handleCategoryChange('all');
  };

  const filteredExpeditions = useMemo(
    () =>
      filterAndSortExpeditions(EXPEDITIONS, {
        category: activeCategory,
        searchQuery,
        difficulty,
        duration,
        altitude,
        sortBy,
      }),
    [activeCategory, searchQuery, difficulty, duration, altitude, sortBy]
  );
  const baseCampImage = IMAGES.baseCamp;
  const regionsCount = new Set(EXPEDITIONS.map((expedition) => expedition.continent)).size;

  return (
    <div className="bg-white">
      <section className="bg-[#F5F6F3]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <div className="mb-7 flex items-center gap-2 text-[12px] font-medium text-[#747A75]">
              <span>Home</span><span aria-hidden="true">/</span><span className="text-[#171A18]">Expeditions</span>
            </div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#536B5B]" /> Expedition Portfolio
            </p>
            <h1 className="max-w-[650px] font-serif text-[44px] leading-[1.02] tracking-[-0.035em] text-[#171A18] sm:text-[58px] lg:text-[68px]">
              Find your next great ascent.
            </h1>
            <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-[#626A64] sm:text-[16px]">
              From Himalayan 8,000-metre peaks to remote international summits, discover an expedition shaped around your ambition.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-9 gap-y-5 border-t border-[#DCE1DC] pt-6">
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">{EXPEDITIONS.length}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Curated routes</p></div>
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">{regionsCount}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Continents</p></div>
              <div><p className="font-serif text-[30px] leading-none text-[#171A18]">1:1</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">Expert planning</p></div>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#25312B] shadow-[0_24px_60px_-32px_rgba(23,26,24,0.45)] sm:min-h-[410px]">
            <img src={baseCampImage.src} alt={baseCampImage.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101613]/75 via-[#101613]/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/70">The Himalaya</p><p className="mt-2 font-serif text-[24px] text-white sm:text-[28px]">A world of possibilities</p></div>
              <span className="shrink-0 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-sm">Built around you</span>
            </div>
          </div>
        </div>
      </section>

      <ExpeditionFilterBar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        duration={duration}
        onDurationChange={setDuration}
        altitude={altitude}
        onAltitudeChange={setAltitude}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredExpeditions.length}
        totalCount={EXPEDITIONS.length}
        onReset={handleReset}
      />

      {/* Grid Results */}
      <section className="bg-[#F7F8F6]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#DCE1DC] pb-6 sm:flex-row sm:items-end sm:pb-7">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B]"><span className="h-px w-6 bg-[#B5A58B]" />The collection</p>
              <h2 className="mt-2 font-serif text-[34px] leading-[1.08] tracking-[-0.025em] text-[#171A18] sm:text-[42px]">Choose your objective</h2>
            </div>
            <p className="max-w-md text-[14px] leading-6 text-[#626A64] sm:pb-1">Compare altitude, season, duration, and technical grade to find the right route.</p>
          </div>
          {filteredExpeditions.length === 0 ? (
            <div className="rounded-2xl border border-[#E8EAE6] bg-white p-12 text-center shadow-sm">
              <p className="font-serif text-[26px] text-[#171A18]">No expeditions match your current filters.</p>
              <p className="mt-2 text-[14px] text-[#747A75]">
                Clear your search query or adjust difficulty, duration, or altitude filters to view all objectives.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 rounded-full bg-[#263A30] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filteredExpeditions.map((exp) => (
                <div key={exp.slug}>
                  <ExpeditionCard expedition={exp} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
