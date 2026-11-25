import { getSevenSummits } from '../data/expeditions';
import { PortfolioHero } from '../components/PortfolioHero';
import { WorldMapSevenSummits } from '../components/WorldMapSevenSummits';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

export function SevenSummitsPage() {
  const summits = getSevenSummits();

  return (
    <div className="bg-white">
      <PortfolioHero
        kicker="Continental Apex Programme"
        title="The Seven Summits"
        description="Ascend the highest mountain on each of the seven continents—guided with cohesive Kathmandu-trained leadership from Alaska’s Kahiltna Glacier and Antarctica’s Sentinel Range to Mount Everest."
        imageKey="sevenSummits"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Expeditions', to: '/expeditions' },
          { label: 'Seven Summits' },
        ]}
        stats={[{ value: summits.length, label: 'Summit routes' }, { value: '7', label: 'Continents' }, { value: '1:1', label: 'Expert planning' }]}
      />

      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <Reveal className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <WorldMapSevenSummits summits={summits} />
        </Reveal>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">Individual Expeditions</p>
            <h2 className="mt-2 font-serif text-[34px] text-[#171A18]">
              Seven Continents · Seven Distinct Disciplines
            </h2>
            <p className="mt-3 text-[15px] text-[#747A75]">
              Whether completing a multi-year continental circuit or targeting a single iconic mountain such as Aconcagua or Denali, each expedition adapts to regional weather and polar/equatorial logistics.
            </p>
          </Reveal>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {summits.map((summit) => (
              <RevealItem key={summit.slug}>
                <ExpeditionCard expedition={summit} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}
