const items = [
  {
    title: 'Free shipping',
    description: 'On eligible orders',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M3 7h11v8H3V7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M14 10h4l3 3v2h-7v-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="17" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="17" r="2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  },
  {
    title: 'Easy support',
    description: 'Help when you need it',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M12 21a9 9 0 1 0-9-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M8 17v-1a4 4 0 0 1 8 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="m3.5 20.5 2.2-2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: 'Secure checkout',
    description: 'Trusted payments every time',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M7 10V8a5 5 0 0 1 10 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="5" y="10" width="14" height="10" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 14v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: 'Made with care',
    description: 'Quality fabrics & finishing',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    )
  }
];

export default function TrustBar() {
  return (
    <section className="border-y border-lightPurple/70 bg-[#fbf9fd]">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 md:py-7">
        {items.map((item) => (
          <div key={item.title} className="flex items-start gap-3 rounded-xl px-2 py-2">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-lightPurple/70 text-darkPurple">
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-veryDarkPurple">{item.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-darkPurple/80">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}