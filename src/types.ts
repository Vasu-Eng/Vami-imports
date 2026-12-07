export type AppRoute = 'home' | 'about' | 'products' | 'global-sourcing' | 'contact';

export type ProductCategoryId =
  | 'all'
  | 'food-grocery'
  | 'beverages'
  | 'functional'
  | 'processed'
  | 'specialty';

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<ProductCategoryId, 'all'>;
  categoryLabel: string;
  origin: string;
  description: string;
  packagingSpec: string;
  imageSrc?: string;
  imageAlt: string;
  editorialPlate?: 'processed' | 'truffle' | 'bulk';
}

export interface CategoryOverviewItem {
  id: string;
  title: string;
  filterKey: ProductCategoryId;
  description: string;
  spanClass: string;
  imageSrc?: string;
  imageAlt: string;
  editorialPlate?: 'processed' | 'bulk';
}

export interface SourcingCorridorNode {
  id: string;
  region: string;
  hub: string;
  commodities: string;
  cx: number;
  cy: number;
  isPrimaryHub?: boolean;
}
