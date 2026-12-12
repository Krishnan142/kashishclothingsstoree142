import Link from 'next/link';

const perks = [
  'Soft, breathable fabrics for all-day comfort',
  'Flattering fits designed for real life',
  'Easy-to-style pieces for work, weekends & outings'
];

export default function StylePromise() {
  return (
    <section className="overflow-hidden bg-veryLightPurple/40 px-4 py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
        <div className="relative order-2 md:order-1">
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-lightPurple/70 blur-2xl" />
          <div className="absolute -bottom-6 right-4 h-28 w-28 rounded-full bg-purple/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[28px] border border-lightPurple bg-white p-5 shadow-[0_10px_35px_rgba(46,46,56,0.06)]">
            <svg viewBox="0 0 560 520" className="h-auto w-full" role="img" aria-label="Illustration of stylish clothing">
              <defs>
                <linearGradient id="style-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f8f4fb" />
                  <stop offset="100%" stopColor="#eceaf7" />
                </linearGradient>
                <linearGradient id="dress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b7a9d8" />
                  <stop offset="100%" stopColor="#8f8fc0" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="560" height="520" rx="28" fill="url(#style-bg)" />
              <circle cx="454" cy="96" r="72" fill="#9d9cc9" opacity="0.12" />
              <circle cx="96" cy="430" r="92" fill="#9d9cc9" opacity="0.1" />
              <path d="M72 402c60-52 122-58 182-26 55 29 108 31 162 2 48-26 82-62 104-112" fill="none" stroke="#9d9cc9" strokeOpacity="0.28" strokeWidth="2.5" />
              {/* decorative sparkles */}
              <g fill="#9d9cc9" opacity="0.55">
                <path d="M438 170l6 14 14 6-14 6-6 14-6-14-14-6 14-6 6-14Z" />
                <path d="M118 126l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" opacity="0.7" />
                <circle cx="488" cy="286" r="4" />
              </g>
              {/* hanger rail */}
              <path d="M120 128h320" stroke="#b8b5d8" strokeWidth="3" strokeLinecap="round" />
              <path d="M140 128v26M280 128v26M420 128v26" stroke="#b8b5d8" strokeWidth="2" strokeLinecap="round" />
              {/* left top */}
              <path d="M140 154c18 0 28 12 30 26l8 56c2 14-8 26-22 26h-32c-14 0-24-12-22-26l8-56c2-14 12-26 30-26Z" fill="#d9d6ea" />
              <path d="M122 176h36" stroke="#b7b2d9" strokeWidth="2" strokeLinecap="round" />
              {/* dress */}
              <path d="M280 150c18 0 30 10 34 28l30 118c4 16-8 32-25 32H241c-17 0-29-16-25-32l30-118c4-18 16-28 34-28Z" fill="url(#dress)" />
              <path d="M260 178h40" stroke="#efeafd" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M280 150v-16m0 0c-10 0-18-8-18-18 0-12 9-21 22-21h8" stroke="#9d9cc9" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="280" cy="212" r="2.5" fill="#efeafd" />
              <circle cx="280" cy="232" r="2.5" fill="#efeafd" />
              <circle cx="280" cy="252" r="2.5" fill="#efeafd" />
              <path d="M246 286c18 10 50 10 68 0" fill="none" stroke="#efeafd" strokeOpacity="0.8" strokeWidth="2" />
              {/* right pants */}
              <path d="M420 154c16 0 28 10 30 24l8 52c1 8-5 16-13 16h-50c-8 0-14-8-13-16l8-52c2-14 14-24 30-24Z" fill="#dcd9ee" />
              <path d="M395 246h50l10 118c1 10-6 18-16 18h-10c-8 0-14-6-15-14l-4-74-4 74c-1 8-7 14-15 14h-10c-10 0-17-8-16-18l10-118Z" fill="#cfcbe6" />
              <path d="M420 246v72" stroke="#b8b2d9" strokeWidth="2" />
              {/* floor shadow */}
              <ellipse cx="280" cy="430" rx="170" ry="20" fill="#9d9cc9" opacity="0.12" />
              <ellipse cx="140" cy="286" rx="44" ry="8" fill="#9d9cc9" opacity="0.1" />
              <ellipse cx="420" cy="406" rx="54" ry="9" fill="#9d9cc9" opacity="0.1" />
            </svg>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-purple">The Kashish promise</p>
          <h2 className="font-lora text-[clamp(30px,22px+2vw,46px)] leading-tight text-veryDarkPurple">
            Style that feels as good as it looks
          </h2>
          <p className="mt-4 max-w-[560px] text-base leading-relaxed text-darkPurple md:text-lg">
            From graceful kurtis to easy everyday pants, our pieces are made to help you feel confident, comfortable, and beautifully you.
          </p>
          <ul className="mt-7 space-y-4">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-darkPurple">
                <span className="mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-lightPurple text-purple">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[15px] leading-relaxed md:text-base">{perk}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/search" className="btn-dark text-[16px]">Shop the collection</Link>
            <p className="text-sm text-darkPurple/80">Loved by women who choose comfort &amp; elegance.</p>
          </div>
        </div>
      </div>
    </section>
  );
}