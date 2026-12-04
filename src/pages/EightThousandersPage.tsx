import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getEightThousanders } from '../data/expeditions';
import { PortfolioHero } from '../components/PortfolioHero';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

export function EightThousandersPage() {
  const allFourteen = getEightThousanders();

  return (
    <div className="bg-white">
      <PortfolioHero
        kicker="The Fourteen Eight-Thousanders"
        title="8,000-Metre Peaks"
        description="Dedicated high-altitude expeditions across all fourteen mountains exceeding 8,000 metres—from Nepal’s Khumbu and Manaslu massifs to the Karakoram and Tibetan plateau."
        imageKey="eightThousandersHero"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Expeditions', to: '/expeditions' },
          { label: '8,000m Peaks' },
        ]}
        stats={[{ value: allFourteen.length, label: 'Eight-thousanders' }, { value: '8,000m+', label: 'High-altitude routes' }, { value: '1:1', label: 'Expert planning' }]}
      />

      {/* Complete 14-Peak Directory Table */}
      <section className="border-b border-[#E8EAE6] bg-alpine-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">Complete Directory</p>
            <h2 className="mt-2 font-serif text-[32px] text-[#171A18]">
              All 14 Eight-Thousanders
            </h2>
            <p className="mt-2 text-[14px] text-[#747A75]">
              Select any mountain below to inspect camp elevations, day-by-day rotations, oxygen architecture, and seasonal windows.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 overflow-x-auto border border-[#E8EAE6] bg-white">
            <table className="w-full min-w-[720px] text-left text-[14px]">
              <thead className="border-b border-[#E8EAE6] bg-[#F7F8F6] text-[12px] text-[#747A75]">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Rank</th>
                  <th className="px-5 py-3.5 font-medium">Peak</th>
                  <th className="px-5 py-3.5 font-medium">Elevation</th>
                  <th className="px-5 py-3.5 font-medium">Location / Range</th>
                  <th className="px-5 py-3.5 font-medium">Duration</th>
                  <th className="px-5 py-3.5 font-medium">Primary Season</th>
                  <th className="px-5 py-3.5 font-medium text-right">Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAE6]">
                {allFourteen.map((peak, index) => (
                  <tr key={peak.slug} className="hover:bg-[#F7F8F6] transition-colors">
                    <td className="px-5 py-4 font-mono text-[13px] tabular-nums text-[#747A75]">
                      {String(index + 1).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-4 font-serif text-[20px] text-[#171A18]">
                      <Link to={`/expeditions/${peak.slug}`} className="hover:text-[#536B5B]">
                        {peak.name}
                      </Link>
                    </td>
                    <td className="px-5 py-4 font-mono text-[13px] tabular-nums text-[#171A18]">
                      {peak.elevationDisplay}
                    </td>
                    <td className="px-5 py-4 text-[#747A75]">{peak.location}</td>
                    <td className="px-5 py-4 tabular-nums text-[#747A75]">{peak.durationDisplay}</td>
                    <td className="px-5 py-4 text-[#747A75]">{peak.bestSeason}</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/expeditions/${peak.slug}`}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#536B5B] hover:text-[#171A18]"
                      >
                        <span>View</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Individual Expedition Cards */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <Reveal>
            <h2 className="font-serif text-[34px] text-[#171A18]">Individual 8,000m Expedition Programmes</h2>
          </Reveal>
          <RevealStagger className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {allFourteen.map((peak) => (
              <RevealItem key={peak.slug}>
                <ExpeditionCard expedition={peak} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}
