// components
import Categories from './Categories';
import CopyRight from './CopyRight';
import Disclaimer from './Disclaimer';
import PaymentMethods from './PaymentMethods';
import SocialMedia from './SocialMedia';

const Footer = () => {
  return (
    <footer className="border-t border-lightPurple bg-gradient-to-b from-white to-[#faf8fc]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-10 md:py-14">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-lightPurple/70 bg-veryLightPurple/40 px-6 py-6 md:flex-row md:items-center">
          <div>
            <p className="font-lora text-2xl font-semibold text-veryDarkPurple">Kashish</p>
            <p className="mt-1 text-sm text-darkPurple">Effortless style for everyday confidence.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-darkPurple">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-purple" />Secure checkout</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-purple" />Quality-first picks</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-purple" />Friendly support</span>
          </div>
        </div>

        <h2 className="sr-only">Footer</h2>
        <div className="flex w-full flex-col items-start justify-between gap-10 md:flex-row md:gap-8">
          <Categories />
          <div className="flex w-full flex-col items-center justify-center gap-6 md:w-auto">
            <SocialMedia />
            <CopyRight />
            <PaymentMethods />
          </div>
          <Disclaimer />
        </div>
      </div>
    </footer>
  );
};

export default Footer;