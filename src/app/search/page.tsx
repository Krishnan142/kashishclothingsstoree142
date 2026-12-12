import { redirect } from 'next/navigation';

import Grid from '@/components/grid';
import ProductGridItems from '@/components/layout/product-grid-items';
import CollectionTabs from '@/components/layout/search/collection-tabs';
import FilterList from '@/components/layout/search/filter';
import { defaultSort, priceSorting, sorting } from '@/lib/constants';
import { getCollections, getProducts } from '@/lib/shopify';

export const runtime = 'edge';

export const metadata = {
  title: 'Catalog',
  description: 'Browse product categories.'
};

export default async function SearchPage({
  searchParams
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const { sort, q: searchValue } = (searchParams || {}) as { [key: string]: string };
  const { sortKey, reverse } = sorting.find((item) => item.slug === sort) || defaultSort;

  const collections = await getCollections();
  const categoryTabs = collections
    .filter((collection) => collection.handle && collection.handle !== 'frontpage')
    .map((collection) => ({
      handle: collection.handle,
      title: collection.title,
      path: collection.path
    }));

  // Catalog should land on a category, not the "all products" grid.
  if (!searchValue) {
    const defaultCollection = categoryTabs.find((collection) => collection.handle !== '') || categoryTabs[0];
    if (defaultCollection) {
      const sortParam = sort ? `?sort=${encodeURIComponent(sort)}` : '';
      redirect(`${defaultCollection.path}${sortParam}`);
    }
  }

  // When searching, show matching products with category tabs for easy navigation.
  const searchResults = searchValue
    ? await getProducts({ sortKey, reverse, query: searchValue })
    : [];

  return (
    <section className="w-full">
      <div className="mx-auto flex w-full max-w-[904px] flex-col items-center justify-center gap-8 px-4">
        <h2 className="font-lora text-3xl font-bold text-darkPurple">Catalog</h2>

        <CollectionTabs collections={categoryTabs} activeHandle="" />

        {searchValue ? (
          <p className="text-darkPurple/80">
            {searchResults.length === 0
              ? 'There are no products that match '
              : `Showing ${searchResults.length} ${searchResults.length === 1 ? 'result' : 'results'} for `}
            <span className="font-semibold text-darkPurple">&quot;{searchValue}&quot;</span>
          </p>
        ) : null}

        <div className="flex w-full items-center justify-end">
          <FilterList list={priceSorting} title="Sort by price" />
        </div>

        {searchResults.length > 0 ? (
          <Grid className="grid-cols-1 items-start justify-center sm:grid-cols-2 lg:grid-cols-3">
            <ProductGridItems products={searchResults} />
          </Grid>
        ) : !searchValue ? (
          <p className="py-6 text-lg text-darkPurple/80">Select a category to browse products.</p>
        ) : null}
      </div>
    </section>
  );
}