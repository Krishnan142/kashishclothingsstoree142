import Link from 'next/link';
import Logo from '@/components/layout/Logo';

export default function HomeVideo() {
  return (
    <section className="relative overflow-hidden bg-[#f7f3fa]">
      <div className="mx-auto grid min-h-[calc(100svh-72px)] w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 pb-10 pt-6 md:min-h-[calc(100vh-80px)] md:grid-cols-2 md:px-8 md:py-10 lg:px-12">
        <div className="relative z-10 order-2 max-w-[640px] md:order-1">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-darkPurple backdrop-blur-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple" />
            Everyday elegance, made easy
          </p>
          <h2 className="font-lora text-[clamp(36px,6vw,68px)] leading-[1.06] tracking-[-0.02em] text-veryDarkPurple">
            Feel beautiful
            <span className="block text-purple">in every moment.</span>
          </h2>
          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-darkPurple md:text-lg">
            Discover graceful kurtis and comfy pants designed for women who love effortless style. Comfort, quality, and confidence in every piece.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/search" className="btn-dark text-[16px] md:text-[18px]">
              Shop Collection
            </Link>
            <Link href="/search?sort=latest-desc" className="hover-line py-2 text-sm font-semibold uppercase tracking-[0.14em] text-darkPurple">
              New arrivals
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-darkPurple/90">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-purple" fill="none" aria-hidden="true">
                <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Premium fabrics</span>
            </div>
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-purple" fill="none" aria-hidden="true">
                <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Comfort-first fit</span>
            </div>
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-purple" fill="none" aria-hidden="true">
                <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Secure checkout</span>
            </div>
          </div>

          <div className="mt-8 hidden md:block">
            <Logo size="sm" className="opacity-80" />
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lightPurple/70 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-purple/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-white/30 shadow-[0_20px_60px_rgba(46,46,56,0.14)]">
            <div className="absolute inset-0 z-10 bg-gradient-to-tr from-veryDarkPurple/25 via-transparent to-white/10" />
            <video
              playsInline
              muted
              loop
              autoPlay
              preload="auto"
              className="h-[52svh] min-h-[360px] w-full object-cover md:h-[72vh] md:min-h-[560px]"
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-4 left-4 z-20 right-4 flex items-end justify-between gap-4">
              <div className="rounded-2xl border border-white/40 bg-white/75 px-4 py-3 backdrop-blur-md shadow-sm">
                <p className="font-lora text-lg font-semibold text-veryDarkPurple">Kurtis &amp; Pants</p>
                <p className="text-xs text-darkPurple">Curated for everyday confidence</p>
              </div>
              <div className="hidden rounded-2xl border border-white/40 bg-white/70 px-4 py-3 text-right backdrop-blur-md shadow-sm sm:block">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-purple">New season</p>
                <p className="text-sm text-veryDarkPurple">Fresh styles in store</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}