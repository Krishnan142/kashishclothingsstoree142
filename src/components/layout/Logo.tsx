// next
import Image from 'next/image';

// clsx
import clsx from 'clsx';

const Logo = ({ size, className }: { size: 'sm' | 'lg'; className?: string }) => {
  return (
    <Image
      src="/images/logo.png"
      width="1024"
      height="1024"
      sizes={size === 'sm' ? '220px' : '360px'}
      className={clsx('w-auto max-w-none', className, {
        'h-[56px] md:h-[64px] xl:h-[76px]': size === 'sm',
        'h-[96px] md:h-[140px]': size === 'lg'
      })}
      alt="Fional logo"
      priority
    />
  );
};

export default Logo;
