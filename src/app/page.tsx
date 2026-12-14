// next
import dynamic from 'next/dynamic';

// loading component
import Loading from '@/components/common/Loading';
const loading = () => <Loading />;

// components
import HomeVideo from '@/components/sections/HomeVideo';
import Discounts from '@/components/sections/Discounts';
import HomePolicyLinks from '@/components/sections/HomePolicyLinks';
const NewArrivals = dynamic(() => import('@/components/sections/NewArrivals/NewArrivals'), {
  loading
});
const AboutUs = dynamic(() => import('@/components/sections/AboutUs'), {
  loading
});

export const runtime = 'edge';

export const metadata = {
  description: 'Fional - trendy kurtis and pants for everyday style.',
  keywords: ['Fional', 'kurti', 'pants', 'clothing store', 'e-commerce', 'indian wear'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Fional',
    siteName: 'Fional',
    description: 'Fional - trendy kurtis and pants for everyday style.',
    images: {
      url: '/images/screenshots/home.webp',
      alt: 'Fional clothing store',
      width: 1200,
      height: 660,
      type: 'image/webp',
      secureUrl: '/images/screenshots/home.webp'
    }
  }
};

export default async function HomePage() {
  return (
    <>
      <HomeVideo />
      <Discounts />
      <NewArrivals />
      <AboutUs />
      <HomePolicyLinks />
    </>
  );
}