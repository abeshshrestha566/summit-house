import { useMemo, useState } from 'react';
import { getTreks } from '../data/expeditions';
import { PageHeader } from '../components/PageHeader';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { RevealItem, RevealStagger } from '../components/Reveal';

export function TrekkingPage() {
  const allTreks = getTreks();
  const [regionFilter, setRegionFilter] = useState<'all' | 'Khumbu' | 'Annapurna' | 'Manaslu / Restricted'>('all');

  const filteredTreks = useMemo(() => {
    if (regionFilter === 'all') return allTreks;
    if (regionFilter === 'Khumbu') {
      return allTreks.filter((t) => ['everest-base-camp', 'everest-three-passes', 'gokyo-lakes'].includes(t.slug));
    }
    if (regionFilter === 'Annapurna') {
      return allTreks.filter((t) => ['annapurna-base-camp', 'annapurna-circuit'].includes(t.slug));
    }
    return allTreks.filter((t) =>
      ['manaslu-circuit', 'upper-mustang', 'langtang-valley', 'kanchenjunga-base-camp'].includes(t.slug)
    );
  }, [allTreks, regionFilter]);

  return (
    <div className="bg-white">
      <PageHeader
        kicker="Himalayan Trails"
        title="Curated Trekking in Nepal"
        description="Explore iconic Khumbu glacial corridors, high alpine pass circuits, trans-Himalayan Mustang canyons, and remote eastern wilderness—guided privately or in small groups."
        imageKey="khumbuTrail"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Trekking' }]}
      />

      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-7 lg:px-10">
          <div className="flex flex-wrap gap-2">
            {(['all', 'Khumbu', 'Annapurna', 'Manaslu / Restricted'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  regionFilter === region
                    ? 'border-[#171A18] bg-[#171A18] text-white'
                    : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                }`}
              >
                {region === 'all' ? 'All 9 Treks' : `${region} Region`}
              </button>
            ))}
          </div>
          <p className="text-[13px] tabular-nums text-[#747A75]">
            Showing {filteredTreks.length} routes
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <RevealStagger
            key={regionFilter}
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            stagger={0.05}
          >
            {filteredTreks.map((trek) => (
              <RevealItem key={trek.slug}>
                <ExpeditionCard expedition={trek} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}
