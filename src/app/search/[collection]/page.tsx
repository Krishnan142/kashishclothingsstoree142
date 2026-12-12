import { getCollection, getCollectionProducts, getCollections } from '@/lib/shopify';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Grid from '@/components/grid';
import ProductGridItems from '@/components/layout/product-grid-items';
import CollectionTabs from '@/components/layout/search/collection-tabs';
import FilterList from '@/components/layout/search/filter';
import { defaultSort, priceSorting, sorting } from '@/lib/constants';

export const runtime = 'edge';

export async function generateMetadata({
  params
}: {
  params: { collection: string };
}): Promise<Metadata> {
  const collection = await getCollection(params.collection);

  if (!collection) return notFound();

  return {
    title: collection.seo?.title || collection.title,
    description:
      collection.seo?.description || collection.description || `${collection.title} products`
  };
}

export default async function CategoryPage({
  params,
  searchParams
}: {
  params: { collection: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const { sort } = (searchParams || {}) as { [key: string]: string };
  const { sortKey, reverse } = sorting.find((item) => item.slug === sort) || defaultSort;
  const [products, collections] = await Promise.all([
    getCollectionProducts({ collection: params.collection, sortKey, reverse }),
    getCollections()
  ]);

  const categoryTabs = collections
    .filter((collection) => collection.handle && collection.handle !== 'frontpage')
    .map((collection) => ({
      handle: collection.handle,
      title: collection.title,
      path: collection.path
    }));

  return (
    <section className="w-full">
      <div className="mx-auto flex w-full max-w-[904px] flex-col items-center justify-center gap-8 px-4">
        <h2 className="font-lora text-3xl font-bold capitalize text-darkPurple">
          {params.collection.replace(/-/g, ' ')}
        </h2>

        <CollectionTabs collections={categoryTabs} activeHandle={params.collection} />

        <div className="flex w-full items-center justify-end">
          <FilterList list={priceSorting} title="Sort by price" />
        </div>

        {products.length === 0 ? (
          <p className="py-6 text-lg text-darkPurple/80">No products found in this collection</p>
        ) : (
          <Grid className="grid-cols-1 items-start justify-center sm:grid-cols-2 lg:grid-cols-3">
            <ProductGridItems products={products} />
          </Grid>
        )}
      </div>
    </section>
  );
}