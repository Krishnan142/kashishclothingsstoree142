import Link from 'next/link';
import { Collection } from '@/lib/shopify/types';

const fallbackCategories = [
  { title: 'Kurtis', href: '/search', note: 'Everyday elegance' },
  { title: 'Pants', href: '/search', note: 'Comfort meets style' },
  { title: 'New In', href: '/search?sort=latest-desc', note: 'Fresh this week' }
];

function CategoryIllustration({ index }: { index: number }) {
  const palettes = [
    { bg: '#f6f1fb', accent: '#9d9cc9', soft: '#dedeed' },
    { bg: '#f8f4f7', accent: '#b08bb8', soft: '#eadcec' },
    { bg: '#f3f5fb', accent: '#8f93c9', soft: '#dde1f3' }
  ] as const;
  const p = palettes[index % palettes.length]!;
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`catg-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg} />
          <stop offset="100%" stopColor={p.soft} />
        </linearGradient>
      </defs>
      <rect width="320" height="220" rx="24" fill={`url(#catg-${index})`} />
      <circle cx="252" cy="52" r="34" fill={p.accent} opacity="0.14" />
      <circle cx="70" cy="170" r="46" fill={p.accent} opacity="0.1" />
      <path d="M40 188 C80 140, 120 140, 160 112 S240 72, 280 86" fill="none" stroke={p.accent} strokeWidth="2" strokeOpacity="0.35" />
      {/* abstract fashion figure / garment */}
      <path d="M160 52c14 0 24 10 24 22 0 10-6 18-14 21l18 60c2 7-3 13-10 13h-36c-7 0-12-6-10-13l18-60c-8-3-14-11-14-21 0-12 10-22 24-22Z" fill={p.accent} opacity="0.22" />
      <path d="M160 58c10 0 18 7 18 16 0 8-5 14-12 16l16 54c1 4-2 8-6 8h-32c-4 0-7-4-6-8l16-54c-7-2-12-8-12-16 0-9 8-16 18-16Z" fill={p.accent} opacity="0.28" />
      <path d="M138 88h44l10 10-14 10h-36l-14-10 10-10Z" fill={p.accent} opacity="0.18" />
      <path d="M116 196h88" stroke={p.accent} strokeWidth="2" strokeOpacity="0.25" strokeLinecap="round" />
      <g fill={p.accent} fillOpacity="0.35">
        <circle cx="96" cy="74" r="3" />
        <circle cx="232" cy="142" r="3" />
        <circle cx="214" cy="156" r="2" />
      </g>
    </svg>
  );
}

export default function CategorySpotlight({
  collections
}: {
  collections: Pick<Collection, 'handle' | 'title' | 'path'>[];
}) {
  const items = (collections.length ? collections : fallbackCategories).slice(0, 3);
  const cards = items.map((item, index) => {
    const title = 'title' in item ? item.title : (item as any).title;
    const href = 'path' in item ? item.path : (item as any).href;
    const note =
      index === 0
        ? 'Made for everyday confidence'
        : index === 1
          ? 'Comfort you can live in'
          : 'Styles you will reach for';
    return { title, href, note, index };
  });

  return (
    <section className="w-full bg-white px-4 py-14 md:py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-purple">Shop by category</p>
            <h2 className="font-lora text-[clamp(30px,22px+2vw,46px)] leading-tight text-veryDarkPurple">
              Find your everyday favorite
            </h2>
            <p className="mt-3 text-base leading-relaxed text-darkPurple md:text-lg">
              Thoughtfully curated styles for women, with comfortable essentials everyone can love.
            </p>
          </div>
          <Link href="/search" className="hover-line text-sm font-semibold uppercase tracking-[0.14em] text-darkPurple">
            Browse all categories
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title + card.href}
              href={card.href}
              className="group overflow-hidden rounded-[24px] border border-lightPurple/80 bg-white shadow-[0_8px_30px_rgba(46,46,56,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(92,92,112,0.12)]"
            >
              <div className="relative aspect-[4/2.8] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
                  <CategoryIllustration index={card.index} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-lora text-2xl font-semibold capitalize text-veryDarkPurple">{card.title.replace(/-/g, ' ')}</h3>
                  <p className="mt-1 text-sm text-darkPurple">{card.note}</p>
                </div>
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-purple/30 text-purple transition-all duration-300 group-hover:bg-purple group-hover:text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}