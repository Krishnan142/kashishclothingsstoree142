import { cookies } from 'next/headers';

import type {
  Cart,
  CartItem,
  Collection,
  Image,
  Menu,
  Page,
  Product,
  ProductVariant
} from './types';

/**
 * Local demo catalogue used when `DEMO_MODE` is enabled or when the Shopify
 * credentials are missing. It mirrors the shapes returned by the real Shopify
 * client so every page/component can render without a store.
 */

const CURRENCY_CODE = 'INR';
const DEMO_CART_COOKIE = 'demo-cart-lines';

const money = (amount: number) => ({
  amount: amount.toFixed(2),
  currencyCode: CURRENCY_CODE
});

const makeImage = (url: string, altText: string): Image => ({
  url,
  altText,
  width: 800,
  height: 1200
});

// Real image URLs from the original public demo store, served from the Shopify
// CDN hostname that `next.config.js` already allows.
const a1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/1700024S0048_x1_a001.jpg?v=1700517145';
const a2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/1700024S0048_x1_a002.jpg?v=1700517144';
const a3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/1700024S0048_x1_c101.jpg?v=1700517144';

const b1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0930_x1_a007.jpg?v=1700534008';
const b2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0930_x1_a013.jpg?v=1700534009';
const b3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0930_x1_c101.jpg?v=1700534007';
const b4 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0930_x1_c102.jpg?v=1700534008';

const c1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0996_x1_a001.jpg?v=1700517338';
const c2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0996_x1_a004.jpg?v=1700517337';
const c3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/3600023F0996_x1_c101.jpg?v=1700517337';

const d1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0174_x1_a000.jpg?v=1700533437';
const d2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0174_x1_a001.jpg?v=1700533437';
const d3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0174_x1_a004.jpg?v=1700533437';
const d4 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0174_x1_c102.jpg?v=1700533437';
const d5 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0174_x1_c103.jpg?v=1700533437';

const e1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0462_x1_a001.jpg?v=1700532897';
const e2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0462_x1_a004.jpg?v=1700532898';
const e3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0462_x1_a017.jpg?v=1700532898';
const e4 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0462_x1_a018.jpg?v=1700532898';

const f1 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0532_x1_a001.jpg?v=1700532577';
const f2 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0532_x1_a002.jpg?v=1700532577';
const f3 =
  'https://cdn.shopify.com/s/files/1/0636/4417/2477/files/4500023F0532_x1_c101.jpg?v=1700532577';

type DemoProductSpec = {
  handle: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  collections: string[];
  tags?: string[];
  availableForSale?: boolean;
};

const productSpecs: DemoProductSpec[] = [
  {
    handle: 'faux-fur-warm-moccasins',
    title: 'Faux Fur Warm Moccasins',
    description:
      'Cosy faux-fur lined moccasins with a soft suede finish, made for cold-weather comfort.',
    price: 7200,
    images: [a1, a2, a3],
    collections: ['kurti']
  },
  {
    handle: 'ankle-fit-short-boots',
    title: 'Ankle Fit Short Boots',
    description:
      'Sleek ankle boots with a sculpted heel and a snug fit that pairs with everything.',
    price: 3140,
    images: [b1, b2, b3],
    collections: ['pants']
  },
  {
    handle: 'long-boots',
    title: 'Long Boots',
    description: 'Knee-high boots in a smooth leather-look finish with a comfortable block heel.',
    price: 1780,
    images: [c1, c2, c3],
    collections: ['kurti']
  },
  {
    handle: 'blundstone-classics',
    title: 'Blundstone Classics',
    description:
      'Everyday pull-on boots built for durability, with elastic side panels and a cushioned sole.',
    price: 3190,
    images: [d1, d2, d3],
    collections: ['pants']
  },
  {
    handle: 'clear-earrings',
    title: 'Clear Earrings',
    description: 'Minimal transparent statement earrings that catch the light with every movement.',
    price: 2090,
    images: [e1, e2, e3],
    collections: ['kurti']
  },
  {
    handle: 'pearl-emotion-bracelet',
    title: 'Pearl Emotion Bracelet',
    description: 'Delicate freshwater pearls on an adjustable clasp for an understated finish.',
    price: 1650,
    images: [f1, f2, f3],
    collections: ['pants']
  },
  {
    handle: 'wool-blend-overcoat',
    title: 'Wool Blend Overcoat',
    description: 'A relaxed double-breasted overcoat in a warm wool blend, cut for easy layering.',
    price: 4290,
    images: [d4, d5, e4],
    collections: ['kurti']
  },
  {
    handle: 'pleated-midi-dress',
    title: 'Pleated Midi Dress',
    description:
      'Fluid pleats and a softly defined waist make this midi dress an effortless staple.',
    price: 2340,
    images: [b4, c2, a3],
    collections: ['pants']
  },
  {
    handle: 'relaxed-canvas-tote',
    title: 'Relaxed Canvas Tote',
    description: 'A roomy everyday tote in sturdy canvas with a clean, structured silhouette.',
    price: 1890,
    images: [e1, f1, a1],
    collections: ['kurti']
  },
  {
    handle: 'cashmere-blend-scarf',
    title: 'Cashmere Blend Scarf',
    description: 'A soft, generously sized scarf in a cashmere blend for warmth without weight.',
    price: 1420,
    images: [e2, f2, b1],
    collections: ['pants']
  },
  {
    handle: 'wide-leg-trousers',
    title: 'Wide Leg Trousers',
    description: 'Tailored wide-leg trousers with a high waist and a fluid, floor-skimming drape.',
    price: 1980,
    images: [c1, d2, e3],
    collections: ['pants']
  },
  {
    handle: 'ribbed-knit-top',
    title: 'Ribbed Knit Top',
    description: 'A close-fitting ribbed knit top that works as a layering piece all year round.',
    price: 1280,
    images: [a2, b2, f3],
    collections: ['kurti']
  }
];

const buildProduct = (spec: DemoProductSpec, index: number): Product => {
  const images = spec.images.map((url) => makeImage(url, spec.title));
  const featuredImage = images[0];

  if (!featuredImage) {
    throw new Error(`[demo] Product "${spec.handle}" must have at least one image.`);
  }

  const variant: ProductVariant = {
    id: `gid://shopify/ProductVariant/${index + 1}`,
    title: 'Default Title',
    availableForSale: spec.availableForSale ?? true,
    selectedOptions: [{ name: 'Title', value: 'Default Title' }],
    price: money(spec.price),
    image: { originalSrc: featuredImage.url }
  };

  return {
    id: `gid://shopify/Product/${index + 1}`,
    handle: spec.handle,
    availableForSale: spec.availableForSale ?? true,
    title: spec.title,
    description: spec.description,
    descriptionHtml: `<p>${spec.description}</p>`,
    options: [
      {
        id: `gid://shopify/ProductOption/${index + 1}`,
        name: 'Title',
        values: ['Default Title']
      }
    ],
    priceRange: {
      maxVariantPrice: money(spec.price),
      minVariantPrice: money(spec.price)
    },
    variants: [variant],
    featuredImage,
    images,
    seo: {
      title: spec.title,
      description: spec.description
    },
    tags: spec.tags ?? [],
    updatedAt: new Date(Date.UTC(2026, 0, 20) - index * 86_400_000).toISOString()
  };
};

const demoProducts: Product[] = productSpecs.map(buildProduct);

const demoProductCollections: Record<string, string[]> = Object.fromEntries(
  productSpecs.map((spec) => [spec.handle, spec.collections])
);

type DemoCollectionSpec = {
  handle: string;
  title: string;
  description: string;
};

const collectionSpecs: DemoCollectionSpec[] = [
  {
    handle: 'all-products',
    title: 'All Products',
    description: 'Every product in the store.'
  },
  { handle: 'kurti', title: 'Kurti', description: 'Stylish kurtis for every day.' },
  { handle: 'pants', title: 'Pants', description: 'Comfortable pants to pair with your look.' }
];

const demoCollections: Collection[] = collectionSpecs.map((spec) => ({
  handle: spec.handle,
  title: spec.title,
  description: spec.description,
  seo: {
    title: spec.title,
    description: spec.description
  },
  path: `/search/${spec.handle}`,
  updatedAt: '2026-01-20T00:00:00.000Z'
}));

const allCollection: Collection = {
  handle: '',
  title: 'All',
  description: 'All products',
  seo: {
    title: 'All',
    description: 'All products'
  },
  path: '/search',
  updatedAt: '2026-01-20T00:00:00.000Z'
};

export const demoMenu: Menu[] = [
  {
    title: 'All Products',
    path: '/search/all-products',
    items: []
  },
  { title: 'Kurti', path: '/search/kurti', items: [] },
  { title: 'Pants', path: '/search/pants', items: [] },
  { title: 'About us', path: '/about-us', items: [] }
];

export const demoPages: Page[] = [
  {
    id: 'gid://shopify/Page/1',
    title: 'About us',
    handle: 'about-us',
    body: '<p>Kashish is your destination for stylish kurtis and comfortable pants. We focus on quality fabrics, flattering fits, and everyday elegance.</p><p>Explore our latest collections and find pieces that feel as good as they look.</p>',
    bodySummary: 'About Kashish clothing store.',
    seo: {
      title: 'About us',
      description: 'About Kashish clothing store.'
    },
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
  }
];

const productHandlesForCollection = (handle: string): string[] => {
  if (handle === '' || handle === 'all-products') {
    return demoProducts.map((product) => product.handle);
  }

  return demoProducts
    .filter((product) => demoProductCollections[product.handle]?.includes(handle))
    .map((product) => product.handle);
};

const sortProducts = (products: Product[], sortKey?: string, reverse?: boolean): Product[] => {
  const sorted = [...products];

  if (sortKey === 'PRICE') {
    sorted.sort(
      (a, b) =>
        Number(a.priceRange.minVariantPrice.amount) - Number(b.priceRange.minVariantPrice.amount)
    );
  } else if (sortKey === 'CREATED_AT' || sortKey === 'CREATED') {
    sorted.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
  }

  return reverse ? sorted.reverse() : sorted;
};

const take = <T>(items: T[], first?: number) =>
  typeof first === 'number' ? items.slice(0, first) : items;

export function demoGetProducts({
  query,
  reverse,
  sortKey,
  first
}: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
  first?: number;
}): Product[] {
  let products = [...demoProducts];

  if (query) {
    const search = query.toLowerCase();
    products = products.filter((product) =>
      [product.title, product.description, ...product.tags].join(' ').toLowerCase().includes(search)
    );
  }

  return take(sortProducts(products, sortKey, reverse), first);
}

export function demoGetCollection(handle: string): Collection | undefined {
  if (handle === '') {
    return allCollection;
  }

  return demoCollections.find((collection) => collection.handle === handle);
}

export function demoGetCollectionProducts({
  collection,
  reverse,
  sortKey,
  first
}: {
  collection: string;
  reverse?: boolean;
  sortKey?: string;
  first?: number;
}): Product[] {
  const handles = productHandlesForCollection(collection);
  const products = demoProducts.filter((product) => handles.includes(product.handle));

  return take(sortProducts(products, sortKey, reverse), first);
}

export function demoGetCollections(): Collection[] {
  return [allCollection, ...demoCollections];
}

export function demoGetMenu(handle: string): Menu[] {
  return handle === 'main-menu' ? demoMenu : [];
}

export function demoGetPage(handle: string): Page | undefined {
  return demoPages.find((page) => page.handle === handle);
}

export function demoGetPages(): Page[] {
  return demoPages;
}

export function demoGetProduct(handle: string): Product | undefined {
  return demoProducts.find((product) => product.handle === handle);
}

export function demoGetProductRecommendations(productId: string, first?: number): Product[] {
  const recommended = demoProducts.filter((product) => product.id !== productId);
  return take(recommended, first);
}

type StoredCartLine = {
  variantId: string;
  quantity: number;
};

const readCartLines = (): StoredCartLine[] => {
  try {
    const raw = cookies().get(DEMO_CART_COOKIE)?.value;

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (line): line is StoredCartLine =>
        typeof line === 'object' &&
        line !== null &&
        typeof (line as StoredCartLine).variantId === 'string' &&
        typeof (line as StoredCartLine).quantity === 'number' &&
        (line as StoredCartLine).quantity > 0
    );
  } catch {
    return [];
  }
};

const writeCartLines = (lines: StoredCartLine[]) => {
  try {
    if (lines.length === 0) {
      cookies().delete(DEMO_CART_COOKIE);
      return;
    }

    cookies().set(DEMO_CART_COOKIE, JSON.stringify(lines), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/'
    });
  } catch {
    // `cookies()` can only be written from a server action / route handler.
  }
};

const findVariant = (
  variantId: string
): { product: Product; variant: ProductVariant } | undefined => {
  for (const product of demoProducts) {
    const variant = product.variants.find((item) => item.id === variantId);

    if (variant) {
      return { product, variant };
    }
  }

  return undefined;
};

const buildCart = (lines: StoredCartLine[], id: string): Cart => {
  const cartLines: CartItem[] = [];

  for (const line of lines) {
    const found = findVariant(line.variantId);

    if (!found) {
      continue;
    }

    cartLines.push({
      id: found.variant.id,
      quantity: line.quantity,
      cost: {
        totalAmount: money(Number(found.variant.price.amount) * line.quantity)
      },
      merchandise: {
        id: found.variant.id,
        title: found.variant.title,
        selectedOptions: found.variant.selectedOptions,
        product: found.product
      }
    });
  }

  const subtotal = cartLines.reduce(
    (total, line) => total + Number(line.cost.totalAmount.amount),
    0
  );
  const totalQuantity = cartLines.reduce((total, line) => total + line.quantity, 0);

  return {
    id,
    checkoutUrl: '/',
    cost: {
      subtotalAmount: money(subtotal),
      totalAmount: money(subtotal),
      totalTaxAmount: money(0)
    },
    lines: cartLines,
    totalQuantity
  };
};

export async function demoCreateCart(): Promise<Cart> {
  return buildCart(readCartLines(), 'demo-cart');
}

export async function demoGetCart(cartId: string): Promise<Cart | undefined> {
  const lines = readCartLines();
  return lines.length > 0 ? buildCart(lines, cartId) : undefined;
}

export async function demoAddToCart(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  const stored = readCartLines();

  for (const line of lines) {
    if (!findVariant(line.merchandiseId)) {
      continue;
    }

    const existing = stored.find((item) => item.variantId === line.merchandiseId);

    if (existing) {
      existing.quantity += line.quantity;
    } else {
      stored.push({ variantId: line.merchandiseId, quantity: line.quantity });
    }
  }

  writeCartLines(stored);
  return buildCart(stored, cartId);
}

export async function demoRemoveFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const stored = readCartLines().filter((line) => !lineIds.includes(line.variantId));
  writeCartLines(stored);
  return buildCart(stored, cartId);
}

export async function demoUpdateCart(
  cartId: string,
  lines: { id: string; merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  const stored = readCartLines();

  for (const line of lines) {
    const index = stored.findIndex((item) => item.variantId === line.merchandiseId);

    if (index === -1) {
      if (line.quantity > 0 && findVariant(line.merchandiseId)) {
        stored.push({ variantId: line.merchandiseId, quantity: line.quantity });
      }
      continue;
    }

    if (line.quantity > 0) {
      stored[index] = { variantId: line.merchandiseId, quantity: line.quantity };
    } else {
      stored.splice(index, 1);
    }
  }

  writeCartLines(stored);
  return buildCart(stored, cartId);
}
