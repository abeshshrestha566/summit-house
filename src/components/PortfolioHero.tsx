import { Link } from 'react-router-dom';
import { IMAGES, type ImageKey } from '../data/images';
import { Reveal } from './Reveal';

interface PortfolioHeroProps {
  kicker: string;
  title: string;
  description: string;
  imageKey: ImageKey;
  breadcrumb: { label: string; to?: string }[];
  stats: { value: string | number; label: string }[];
  imageEyebrow?: string;
  imageTitle?: string;
}

export function PortfolioHero({ kicker, title, description, imageKey, breadcrumb, stats, imageEyebrow = 'Summit House Expeditions', imageTitle = 'A world of possibilities' }: PortfolioHeroProps) {
  const image = IMAGES[imageKey];

  return (
    <section className="relative overflow-hidden border-b border-[#D6E0E6] bg-[#F4F7F9]">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] bg-[radial-gradient(circle_at_18%_30%,rgba(204,219,228,0.65),transparent_58%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1360px] items-center gap-8 px-4 py-9 min-[390px]:px-5 sm:px-6 sm:py-16 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:py-20">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#617482] sm:mb-7 sm:gap-2.5">
            {breadcrumb.map((item, index) => (
              <span key={item.label} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.to ? <Link to={item.to} className="transition-colors hover:text-[#142B38]">{item.label}</Link> : <span className="text-[#1E3441]">{item.label}</span>}
              </span>
            ))}
          </nav>
          <p className="inline-flex rounded-full border border-[#C8D5DD] bg-white/80 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#526C7D] shadow-[0_8px_24px_-20px_rgba(15,42,58,0.5)]">
            {kicker}
          </p>
          <h1 className="mt-4 max-w-[650px] font-serif text-[40px] leading-[1] tracking-[-0.04em] text-[#111C23] min-[390px]:text-[44px] sm:mt-5 sm:text-[60px] lg:text-[70px]">{title}</h1>
          <p className="mt-4 max-w-[570px] text-[16px] leading-7 text-[#566772] sm:mt-6 sm:text-[17px] sm:leading-8">{description}</p>
          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#C9D5DC] pt-5 sm:mt-9 sm:flex sm:flex-wrap sm:gap-x-10 sm:gap-y-5 sm:pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-[25px] leading-none text-[#172A36] sm:text-[31px]">{stat.value}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#71818B] sm:text-[12px] sm:tracking-[0.11em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative min-h-[280px] overflow-hidden rounded-[18px] border border-white/80 bg-[#142630] shadow-[0_30px_75px_-38px_rgba(10,31,44,0.58)] min-[390px]:min-h-[320px] sm:min-h-[450px] sm:rounded-[22px]">
          <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/88 via-[#07131B]/8 to-[#0B2434]/10" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 min-[390px]:p-6 sm:p-9">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D8E4EB]">{imageEyebrow}</p>
              <p className="mt-3 max-w-lg font-serif text-[28px] leading-[1.08] text-white sm:text-[35px]">{imageTitle}</p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md sm:inline-flex">
              Field programme
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
