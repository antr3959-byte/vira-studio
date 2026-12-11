import type { ProductColor, ProductSpec } from "@/db/schema";

export interface CategoryDTO {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  iconName: string;
  sortOrder: number;
  productCount?: number;
}

export interface ProductDTO {
  id: number;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  description: string;
  categoryId: number;
  categorySlug: string;
  categoryName: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  imageUrl: string;
  galleryUrls: string[];
  colors: ProductColor[];
  specs: ProductSpec[];
  badge: string | null;
  isFeatured: boolean;
  isHero: boolean;
  heroTagline: string | null;
  rating: number;
  reviewCount: number;
  sortOrder: number;
  createdAt: string;
}

export interface ReviewDTO {
  id: number;
  productId: number;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface CartItemDTO {
  id: number;
  productId: number;
  slug: string;
  sku: string;
  name: string;
  imageUrl: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  selectedColor: string;
  quantity: number;
  lineTotal: number;
}

export interface OrderItemDTO {
  id: number;
  productId: number | null;
  productName: string;
  productImage: string;
  selectedColor: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderDTO {
  id: number;
  trackingCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  city: string;
  address: string;
  postalCode: string | null;
  notes: string | null;
  shippingMethod: string;
  couponCode: string | null;
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItemDTO[];
}
