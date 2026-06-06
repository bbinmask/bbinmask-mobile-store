type Category = "iphone" | "android" | "refurbished" | "accessories";
type Condition = "New" | "Refurbished" | "Used";

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;

  banner: string;
  images: string[];

  shortDescription: string;
  description: string;

  reviews: number;
  rating: number;

  category: Category;
  condition: Condition;

  sold?: number;
  badge?: string;
  featured?: boolean;

  basePrice: number;

  variants: ProductVariant[];

  specs: ProductSpec[];

  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductVariant {
  id: string;

  color: {
    name: string;
    hex: string;
    images: string[];
  };
  storage: string;
  price: number;
  stock: number;
  inStock: boolean;
}
export interface ProductSpec {
  label: string;
  value: string;
}
