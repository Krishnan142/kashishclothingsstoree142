import Link from 'next/link';

const links = [
  {
    href: '/about-us',
    title: 'About Us',
    description: 'Learn more about Kashish and our story.'
  },
  {
    href: '/terms-and-conditions',
    title: 'Terms & Conditions',
    description: 'Read the terms for using our store and placing orders.'
  },
  {
    href: '/return-policy',
    title: 'Return Policy',
    description: 'Understand our returns, exchanges, and support process.'
  }
];

export default function HomePolicyLinks() {
  return (
    <section className="border-t border-lightPurple/70 bg-white px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="max-w-[620px]">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-purple">Helpful information</p>
          <h2 className="font-lora text-[clamp(28px,22px+1.8vw,40px)] leading-tight text-veryDarkPurple">
            Everything you need to know
          </h2>
          <p className="mt-3 text-base leading-relaxed text-darkPurple">
            Quick links to our policies and story, so you can shop with confidence.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-[20px] border border-lightPurple bg-[#fbf9fd] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple/40 hover:shadow-[0_10px_30px_rgba(92,92,112,0.08)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-lora text-2xl font-semibold text-veryDarkPurple">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-darkPurple">{item.description}</p>
                </div>
                <span className="mt-1 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-purple/25 text-purple transition-colors duration-300 group-hover:bg-purple group-hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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