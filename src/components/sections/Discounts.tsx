// react-fast-marquee
import Marquee from 'react-fast-marquee';

const Discounts = () => {
  return (
    <div className="bg-veryDarkPurple px-[4px] py-[8px] text-sm font-medium tracking-wide text-white md:px-[8px] md:text-[15px]">
      <Marquee autoFill={true} speed={38}>
        <div className="ml-10 flex items-center justify-center gap-10">
          <p>Free shipping on eligible orders</p>
          <span className="inline-block h-1 w-1 rounded-full bg-white/70" />
          <p>New styles added regularly</p>
          <span className="inline-block h-1 w-1 rounded-full bg-white/70" />
          <p>Secure checkout &amp; easy support</p>
          <span className="inline-block h-1 w-1 rounded-full bg-white/70" />
        </div>
      </Marquee>
    </div>
  );
};

export default Discounts;