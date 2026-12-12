'use server';

// shopify
import { getCollectionProducts } from '@/lib/shopify';

export const getProducts = async (collection: string, count = 5) => {
  return await getCollectionProducts({ collection, sortKey: 'BEST_SELLING', first: count });
};
