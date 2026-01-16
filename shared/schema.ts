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

// Outlet Recommendation
export const outletRecommendationSchema = z.object({
  outlet: outletSchema,
  matchingProducts: z.number(),
  avgDiscount: z.number(),
  valueScore: z.number(),
});

export type OutletRecommendation = z.infer<typeof outletRecommendationSchema>;
