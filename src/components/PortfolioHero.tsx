import { Link } from 'react-router-dom';
import { IMAGES, type ImageKey } from '../data/images';

interface PortfolioHeroProps {
  kicker: string;
  title: string;
  description: string;
  imageKey: ImageKey;
  breadcrumb: { label: string; to?: string }[];
  stats: { value: string | number; label: string }[];
}

export function PortfolioHero({ kicker, title, description, imageKey, breadcrumb, stats }: PortfolioHeroProps) {
  const image = IMAGES[imageKey];

  return (
    <section className="bg-[#F5F6F3]">
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10 lg:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#747A75]">
            {breadcrumb.map((item, index) => (
              <span key={item.label} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.to ? <Link to={item.to} className="transition-colors hover:text-[#171A18]">{item.label}</Link> : <span className="text-[#171A18]">{item.label}</span>}
              </span>
            ))}
          </nav>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#536B5B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#536B5B]" />{kicker}
          </p>
          <h1 className="max-w-[650px] font-serif text-[44px] leading-[1.02] tracking-[-0.035em] text-[#171A18] sm:text-[58px] lg:text-[68px]">{title}</h1>
          <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-[#626A64] sm:text-[16px]">{description}</p>
          <div className="mt-9 flex flex-wrap gap-x-9 gap-y-5 border-t border-[#DCE1DC] pt-6">
            {stats.map((stat) => <div key={stat.label}><p className="font-serif text-[30px] leading-none text-[#171A18]">{stat.value}</p><p className="mt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#747A75]">{stat.label}</p></div>)}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#25312B] shadow-[0_24px_60px_-32px_rgba(23,26,24,0.45)] sm:min-h-[410px]">
          <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101613]/75 via-[#101613]/5 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-white/70">Summit House Expeditions</p><p className="mt-2 font-serif text-[24px] text-white sm:text-[28px]">A world of possibilities</p></div>
        </div>
      </div>
    </section>
  );
}
