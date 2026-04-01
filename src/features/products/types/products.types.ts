export type ProductCategory = {
  id: string;
  name: string;
  description?: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  categoryId: string;
  image: string;
  featured?: boolean;
};

export type ProductsCatalog = {
  categories: ProductCategory[];
  products: Product[];
};
