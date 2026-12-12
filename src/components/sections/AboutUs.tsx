const AboutUs = () => {
  return (
    <section className="relative overflow-hidden border-t border-lightPurple bg-gradient-to-b from-lightPurple/60 to-white py-14 md:py-20">
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-purple/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-lightPurple blur-3xl" />
      <h2 className="sr-only">About Kashish</h2>
      <div className="relative mx-auto flex max-w-[95%] flex-col items-center justify-center gap-6 text-center md:max-w-[760px]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-purple">About Kashish</p>
        <h3 className="font-lora text-[clamp(30px,20px+2vw,46px)] font-semibold leading-tight text-veryDarkPurple">
          Made for everyday confidence
        </h3>
        <p className="max-w-[680px] text-[16px] leading-relaxed text-darkPurple md:text-[20px]">
          Kashish brings you thoughtfully chosen kurtis and pants that blend comfort with effortless style. Designed for women who love looking put-together every day, and versatile enough for everyone who values quality.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-darkPurple/90">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple" />
            Quality-first picks
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple" />
            Comfort you can feel
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple" />
            Style for real life
          </span>
        </div>
        <a href="/about-us" className="btn-very-dark mt-4 text-[16px] md:text-[18px]">
          Our Story
        </a>
      </div>
    </section>
  );
};

export default AboutUs;