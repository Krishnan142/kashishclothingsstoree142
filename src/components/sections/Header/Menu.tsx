'use client';

import Link from 'next/link';

import { Menu as MenuType } from '@/lib/shopify/types';

const Menu = ({ menu }: { menu: MenuType[] }) => {
  return (
    <>
      {menu.length ? (
        <ul className="hidden h-full gap-[16px] text-base font-medium text-veryDarkPurple md:flex md:items-center lg:gap-[24px] lg:text-[18px] xl:gap-[48px]">
          {menu.map((item: MenuType) => (
            <li key={item.title} className="h-full">
              <Link
                href={item.path}
                className="header-link flex h-full items-center justify-center transition-colors duration-300 hover:text-purple"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
};

export default Menu;
