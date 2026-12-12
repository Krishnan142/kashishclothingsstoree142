// next
import Image from 'next/image';

export default function OpenCart({ quantity }: { quantity?: number }) {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      <Image src="/images/cart.png" width="28" height="28" alt="cart" />
      {quantity ? (
        <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-purple px-1 text-[10px] font-semibold leading-none text-white">
          {quantity}
        </span>
      ) : null}
    </div>
  );
}
