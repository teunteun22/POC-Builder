import { z } from "zod";

// --- Data Models ---

export const outletSchema = z.object({
  id: z.string(),
  name: z.string(),
  location: z.string(),
  image: z.string().optional(),
});

export const productSchema = z.object({
  id: z.string(),
  brand: z.string(),
  category: z.string(),
  season: z.string(),
  name: z.string(),
  originalPrice: z.number(),
  images: z.array(z.string()),
  description: z.string().optional(),
});

export const inventoryItemSchema = z.object({
  outletId: z.string(),
  productId: z.string(),
  size: z.string(),
  quantity: z.number(),
  discountRate: z.number(), // Percentage, e.g., 30 for 30%
  salePrice: z.number(),
});

// --- API Exchange Types ---

export type Outlet = z.infer<typeof outletSchema>;
export type Product = z.infer<typeof productSchema>;
export type InventoryItem = z.infer<typeof inventoryItemSchema>;

// Detailed product view for a specific outlet (merges Product + Inventory)
export const outletProductSchema = productSchema.extend({
  availableSizes: z.array(z.object({
    size: z.string(),
    quantity: z.number(),
    salePrice: z.number(),
    discountRate: z.number(),
  })),
  maxDiscount: z.number(),
  minPrice: z.number(),
});

export type OutletProduct = z.infer<typeof outletProductSchema>;

// Filter parameters
export const productFilterSchema = z.object({
  size: z.string().optional(),
  brand: z.string().optional(),
  minDiscount: z.number().optional(),
  category: z.string().optional(),
});

export type ProductFilters = z.infer<typeof productFilterSchema>;

// Outlet Recommendation with GDI breakdown
// GDI = Good Deal Index (가성비 지수)
// Formula: GDI = 0.45*sizeMatchScore + 0.35*discountScore + 0.20*stockScore
export const outletRecommendationSchema = z.object({
  outlet: outletSchema.extend({
    isPremium: z.boolean().optional(),
    city: z.string().optional(),
  }),
  matchingProducts: z.number(),  // 내 사이즈 상품 수
  totalBrandProducts: z.number(), // 선택 브랜드 전체 상품 수
  avgDiscount: z.number(),        // 평균 할인율 (%)
  lowStockCount: z.number(),      // 재고 임박 상품 수 (quantity <= 2)
  // GDI Score breakdown
  sizeMatchScore: z.number(),     // (내 사이즈 상품 수 / 전체 브랜드 상품 수) * 100
  discountScore: z.number(),      // 평균 할인율 정규화 (0~100)
  stockScore: z.number(),         // 평균 재고 정규화 (0~100)
  valueScore: z.number(),         // GDI = 0.45*sizeMatch + 0.35*discount + 0.20*stock
});

export type OutletRecommendation = z.infer<typeof outletRecommendationSchema>;
