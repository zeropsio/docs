export type Product = 'zerops' | 'platform' | 'mate' | 'box';

export const PRODUCT_LABEL: Record<Product, string> = {
  zerops: 'Zerops',
  platform: 'Platform',
  mate: 'Mate',
  box: 'Box',
};

// Every sidebar that is not listed here (nodejs, postgresql, ...) belongs to Platform.
const PRODUCT_BY_SIDEBAR: Record<string, Product> = {
  homepage: 'zerops',
  mate: 'mate',
  zbox: 'box',
};

export function productOfSidebar(sidebar: string): Product {
  return PRODUCT_BY_SIDEBAR[sidebar] ?? 'platform';
}
