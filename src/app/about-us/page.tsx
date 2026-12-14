import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kashish - everyday elegance in kurtis and pants.'
};

export default function AboutUsPage() {
  return (
    <>
      <h1 className="mb-8 text-center font-lora text-[clamp(32px,20px_+_2vw,40px)] font-bold text-darkPurple md:mb-12">
        About Us
      </h1>
      <div className="space-y-6 text-[18px] leading-relaxed text-purple">
        <p>
          <span className="font-semibold text-darkPurple">Kashish</span> is built around a simple idea:
          everyday clothing should feel comfortable, look beautiful, and make you feel confident.
        </p>
        <p>
          We curate stylish kurtis and comfortable pants designed for real life - from daily wear to
          easy outings. Our focus is on flattering fits, wearable fabrics, and timeless pieces you
          can reach for again and again.
        </p>
        <p>
          Every collection is chosen with care so you get style without the stress. Whether you love
          minimal looks or statement colors, Kashish is here to help you feel your best, every day.
        </p>
        <div className="rounded-[16px] border border-lightPurple bg-[#fbf9fd] p-6">
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">What we stand for</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px]">
            <li>Comfort-first designs for everyday wear</li>
            <li>Quality-focused selection and finishing</li>
            <li>Simple, elegant styles for women and versatile essentials for everyone</li>
          </ul>
        </div>
      </div>
    </>
  );
}