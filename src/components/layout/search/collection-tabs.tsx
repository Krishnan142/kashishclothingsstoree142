import Link from 'next/link';
import clsx from 'clsx';
import { Collection } from '@/lib/shopify/types';

export default function CollectionTabs({
  collections,
  activeHandle
}: {
  collections: Pick<Collection, 'handle' | 'title' | 'path'>[];
  activeHandle: string;
}) {
  if (!collections.length) return null;

  return (
    <nav aria-label="Categories" className="w-full">
      <ul className="flex w-full items-center justify-start gap-2 overflow-x-auto border-b border-purple/20 pb-px md:justify-center md:gap-6">
        {collections.map((collection) => {
          const active = collection.handle === activeHandle;
          return (
            <li key={collection.handle} className="flex-shrink-0">
              <Link
                href={collection.path}
                className={clsx(
                  'inline-block whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 md:px-1 md:text-base',
                  {
                    'border-purple text-darkPurple': active,
                    'border-transparent text-purple/80 hover:border-purple/40 hover:text-darkPurple':
                      !active
                  }
                )}
              >
                {collection.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
