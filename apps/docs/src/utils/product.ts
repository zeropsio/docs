export type Product = 'cloud' | 'mate' | 'box' | 'blocks';

export const PRODUCT_LABEL: Record<Product, string> = {
  cloud: 'Cloud',
  mate: 'Mate',
  box: 'Box',
  blocks: 'Building blocks',
};

export const PRODUCT_LINE: Record<Product, string> = {
  cloud: 'You bring the code and deploy it.',
  mate: 'Your coding agents, with a whole cloud behind them.',
  box: 'Give every agent a machine of its own.',
  blocks: 'What works the same in all three.',
};

// Every sidebar that is not listed here (nodejs, postgresql, ...) is about something all products share.
const PRODUCT_BY_SIDEBAR: Record<string, Product> = {
  cloud: 'cloud',
  mate: 'mate',
  zbox: 'box',
};

export function productOfSidebar(sidebar: string): Product {
  return PRODUCT_BY_SIDEBAR[sidebar] ?? 'blocks';
}
