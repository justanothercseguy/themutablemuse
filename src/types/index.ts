export type ProductType = "digital" | "physical" | "both";
export type FulfillmentType = "digital" | "physical";

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  fulfillment_type: FulfillmentType;
  price_inr: number;
  sku: string;
  attributes: Record<string, string>;
  digital_file_key: string | null;
  weight_grams: number;
  hsn_code: string;
  stock_qty: number;
  low_stock_threshold: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  whats_included: string;
  category: string;
  product_type: ProductType;
  base_price_inr: number;
  tags: string[];
  theme_colors: string[];
  images: string[];
  file_specs: string;
  physical_specs: string;
  license_terms: string;
  processing_days: number;
  is_bestseller: boolean;
  is_new: boolean;
  is_visible: boolean;
  created_at: string;
  variants: ProductVariant[];
  avg_rating?: number;
  review_count?: number;
}

export interface CartPersonalization {
  recipient_name?: string;
  custom_date?: string;
  custom_message?: string;
  reference_image_url?: string;
}

export interface CartItem {
  variant_id: string;
  product_id: string;
  slug: string;
  title: string;
  variant_name: string;
  fulfillment_type: FulfillmentType;
  unit_price_inr: number;
  quantity: number;
  image: string;
  weight_grams: number;
  hsn_code: string;
  personalization?: CartPersonalization;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string | null;
  author_name: string;
  rating: number;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
}
