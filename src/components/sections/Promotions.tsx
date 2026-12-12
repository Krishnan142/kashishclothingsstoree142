'use client';

// next
import Image from 'next/image';
import Link from 'next/link';

// react-scroll-parallax
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';

const Promotions = () => {
  return (
    <ParallaxProvider>
      <section className="px-4 py-10 md:py-14">
        <div className="relative mx-auto h-[520px] w-full max-w-[1200px] overflow-hidden rounded-[32px] sm:h-[560px] md:h-[620px]">
          <h2 className="sr-only">Featured collection</h2>
          <Parallax speed={-18} className="relative hidden h-full w-full sm:block">
            <Image
              src="/images/promotions/winter.jpg"
              alt="Featured seasonal collection"
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover"
              priority={false}
            />
          </Parallax>
          <div className="relative block h-full w-full sm:hidden">
            <Image
              src="/images/promotions/winter.jpg"
              alt="Featured seasonal collection"
              fill
              sizes="100vw"
              className="object-cover"
              priority={false}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#2e2e38]/60 via-[#2e2e38]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2e2e38]/30 via-transparent to-transparent" />

          <div className="absolute inset-y-0 left-0 flex max-w-[680px] flex-col items-start justify-center px-6 py-10 text-white sm:px-10 md:px-14">
            <p className="mb-3 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
              Featured edit
            </p>
            <h3 className="font-lora text-[clamp(34px,5vw,62px)] font-semibold leading-[1.08]">
              Stay Warm.
              <span className="block">Stay Stylish.</span>
            </h3>
            <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-white/90 sm:text-lg">
              Layer up in cozy silhouettes and flattering fits. Discover seasonal picks that look polished and feel effortless.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link className="btn bg-white text-veryDarkPurple hover:border-white hover:bg-lightPurple hover:text-veryDarkPurple" href="/search">
                Explore Collection
              </Link>
              <span className="text-sm text-white/85">Comfort-first styles for every day</span>
            </div>
          </div>
        </div>
      </section>
    </ParallaxProvider>
  );
};

export default Promotions;