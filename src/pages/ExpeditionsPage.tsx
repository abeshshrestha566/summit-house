import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EXPEDITIONS, type ExpeditionCategory } from '../data/expeditions';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { PortfolioHero } from '../components/PortfolioHero';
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
  const regionsCount = new Set(EXPEDITIONS.map((expedition) => expedition.continent)).size;
  const categoryCounts = Object.fromEntries(
    CATEGORY_TABS.map((tab) => [
      tab.key,
      tab.key === 'all' ? EXPEDITIONS.length : EXPEDITIONS.filter((expedition) => expedition.categories.includes(tab.key as ExpeditionCategory)).length,
    ])
  ) as Record<CategoryFilter, number>;

  return (
    <div className="bg-white">
      <PortfolioHero
        kicker="Expedition Portfolio"
        title="Find your next great ascent."
        description="From Himalayan 8,000-metre peaks to remote international summits, discover an expedition shaped around your ambition."
        imageKey="baseCamp"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Expeditions' }]}
        stats={[
          { value: EXPEDITIONS.length, label: 'Curated routes' },
          { value: regionsCount, label: 'Continents' },
          { value: '1:1', label: 'Expert planning' },
        ]}
        imageEyebrow="The Himalaya"
        imageTitle="A world of possibilities"
      />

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
        categoryCounts={categoryCounts}
        onReset={handleReset}
      />

      {/* Grid Results */}
      <section className="bg-[#F7F8F6]">
        <div className="mx-auto max-w-[1360px] px-4 py-9 min-[390px]:px-5 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#DCE1DC] pb-6 sm:flex-row sm:items-end sm:pb-7">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B]"><span className="h-px w-6 bg-[#B5A58B]" />The collection</p>
              <h2 className="mt-2 font-serif text-[31px] leading-[1.08] tracking-[-0.025em] text-[#171A18] sm:text-[42px]">Choose your objective</h2>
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
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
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
