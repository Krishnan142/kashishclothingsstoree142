// next
import dynamic from 'next/dynamic';

// loading component
import Loading from '@/components/common/Loading';
const loading = () => <Loading />;

// shopify
import { getCollections } from '@/lib/shopify';

// components
import HomeVideo from '@/components/sections/HomeVideo';
import Discounts from '@/components/sections/Discounts';
import HomePolicyLinks from '@/components/sections/HomePolicyLinks';
const BestSellers = dynamic(() => import('@/components/sections/BestSellers'), {
  loading
});
const NewArrivals = dynamic(() => import('@/components/sections/NewArrivals/NewArrivals'), {
  loading
});
const AboutUs = dynamic(() => import('@/components/sections/AboutUs'), {
  loading
});

export const runtime = 'edge';

export const metadata = {
  description: 'Kashish - trendy kurtis and pants for everyday style.',
  keywords: ['kashish', 'kurti', 'pants', 'clothing store', 'e-commerce', 'indian wear'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Kashish',
    siteName: 'Kashish',
    description: 'Kashish - trendy kurtis and pants for everyday style.',
    images: {
      url: '/images/screenshots/home.webp',
      alt: 'Kashish clothing store',
      width: 1200,
      height: 660,
      type: 'image/webp',
      secureUrl: '/images/screenshots/home.webp'
    }
  }
};

export default async function HomePage() {
  // Only offer collections that actually exist in the store, so the Best
  // Sellers tabs never point at a missing handle (e.g. a deleted collection).
  // `frontpage` is Shopify's theme-level "Home page" collection, not a category.
  const collections = (await getCollections())
    .filter(
      (collection) =>
        collection.handle &&
        collection.handle !== 'frontpage' &&
        !collection.handle.startsWith('hidden')
    )
    .map((collection) => ({ handle: collection.handle, title: collection.title, path: collection.path }));

  return (
    <>
      <HomeVideo />
      <Discounts />
      <BestSellers collections={collections} />
      <NewArrivals />
      <AboutUs />
      <HomePolicyLinks />
    </>
  );
}