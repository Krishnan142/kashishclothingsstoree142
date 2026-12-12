import { getMenu } from '@/lib/shopify';

import { UserIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import MobileMenu from './mobile-menu';

// next

// components
import Cart from '@/components/cart';
import OpenCart from '@/components/cart/open-cart';
import Logo from '@/components/layout/Logo';
import { Suspense } from 'react';
import Menu from './Menu';
import SearchIcon from './SearchIcon';

const Header = async () => {
  const menu = await getMenu('main-menu');
  return (
    <header className="flex w-full items-center justify-center border-b border-purple bg-white/80 px-[8px] py-[4px] md:h-[80px] md:py-0 xl:px-[48px]">
      <h1 className="sr-only">Kashish</h1>
      <nav className="flex h-full w-full max-w-full items-center justify-between md:w-[1440px]">
        <h2 className="sr-only">Main Navigation Menu</h2>
        <div className="flex h-full w-full items-center justify-between">
          <div className="flex items-center md:hidden">
            <MobileMenu menu={menu} />
          </div>
          <Link
            href="/"
            title="Home"
            className="flex items-center justify-center md:h-full"
          >
            <Logo size="sm" />
          </Link>
          <Menu menu={menu} />
          <div className="flex items-center justify-end gap-1 md:w-[115px] md:gap-2 xl:w-[150px]">
            <SearchIcon />
            <Link
              href="/account"
              title="My account"
              aria-label="My account"
              className="inline-flex h-10 w-10 items-center justify-center text-darkPurple transition-colors duration-300 hover:text-purple"
            >
              <UserIcon className="h-7 w-7" />
            </Link>
            <Suspense fallback={<OpenCart />}>
              <Cart />
            </Suspense>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
