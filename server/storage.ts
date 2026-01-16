import { 
  Outlet, 
  Product, 
  InventoryItem, 
  OutletProduct, 
  ProductFilters,
  OutletRecommendation
} from "@shared/schema";
import { OUTLETS, PRODUCTS, INVENTORY } from "./mockData";

export interface IStorage {
  getOutlets(): Promise<Outlet[]>;
  getOutlet(id: string): Promise<Outlet | undefined>;
  getOutletProducts(outletId: string, filters?: ProductFilters): Promise<OutletProduct[]>;
  getAllBrands(): Promise<string[]>;
  getAllCategories(): Promise<string[]>;
  getAllProducts(filters?: ProductFilters): Promise<OutletProduct[]>;
  getOutletRecommendations(size?: string, brands?: string[], weightMode?: 'discount' | 'stock' | 'balanced'): Promise<OutletRecommendation[]>;
}

export class MemStorage implements IStorage {
  async getOutlets(): Promise<Outlet[]> {
    return OUTLETS;
  }

  async getOutlet(id: string): Promise<Outlet | undefined> {
    return OUTLETS.find(o => o.id === id);
  }

  async getOutletProducts(outletId: string, filters?: ProductFilters): Promise<OutletProduct[]> {
    // 1. Get inventory for this outlet
    let outletInventory = INVENTORY.filter(item => item.outletId === outletId);

    // 2. Filter by Size if provided (Size Hunter)
    if (filters?.size) {
      outletInventory = outletInventory.filter(item => 
        item.size === filters.size && item.quantity > 0
      );
    }

    // 3. Group inventory by product
    const productMap = new Map<string, InventoryItem[]>();
    outletInventory.forEach(item => {
      if (!productMap.has(item.productId)) {
        productMap.set(item.productId, []);
      }
      productMap.get(item.productId)?.push(item);
    });

    // 4. Build OutletProduct objects
    const results: OutletProduct[] = [];

    for (const [productId, inventoryItems] of productMap.entries()) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) continue;

      // Filter by Brand
      if (filters?.brand && product.brand !== filters.brand) continue;
      // Filter by Category
      if (filters?.category && product.category !== filters.category) continue;

      // Calculate aggregates
      const availableSizes = inventoryItems.map(item => ({
        size: item.size,
        quantity: item.quantity,
        salePrice: item.salePrice,
        discountRate: item.discountRate
      })).sort((a, b) => {
        // Simple numeric sort if possible, else string
        const numA = parseFloat(a.size);
        const numB = parseFloat(b.size);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
        return a.size.localeCompare(b.size);
      });

      if (availableSizes.length === 0) continue;

      const maxDiscount = Math.max(...availableSizes.map(i => i.discountRate));
      const minPrice = Math.min(...availableSizes.map(i => i.salePrice));

      // Filter by Min Discount
      if (filters?.minDiscount && maxDiscount < filters.minDiscount) continue;

      results.push({
        ...product,
        availableSizes,
        maxDiscount,
        minPrice
      });
    }

    return results;
  }

  async getAllBrands(): Promise<string[]> {
    const brands = new Set(PRODUCTS.map(p => p.brand));
    return Array.from(brands).sort();
  }

  async getAllCategories(): Promise<string[]> {
    const categories = new Set(PRODUCTS.map(p => p.category));
    return Array.from(categories).sort();
  }

  async getAllProducts(filters?: ProductFilters): Promise<OutletProduct[]> {
    let filteredInventory = [...INVENTORY];

    if (filters?.size) {
      filteredInventory = filteredInventory.filter(item => 
        item.size === filters.size && item.quantity > 0
      );
    }

    const productMap = new Map<string, InventoryItem[]>();
    filteredInventory.forEach(item => {
      if (!productMap.has(item.productId)) {
        productMap.set(item.productId, []);
      }
      productMap.get(item.productId)?.push(item);
    });

    const results: OutletProduct[] = [];

    for (const [productId, inventoryItems] of productMap.entries()) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) continue;

      if (filters?.brand && product.brand !== filters.brand) continue;
      if (filters?.category && product.category !== filters.category) continue;

      const availableSizes = inventoryItems.map(item => ({
        size: item.size,
        quantity: item.quantity,
        salePrice: item.salePrice,
        discountRate: item.discountRate
      })).sort((a, b) => {
        const numA = parseFloat(a.size);
        const numB = parseFloat(b.size);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
        return a.size.localeCompare(b.size);
      });

      if (availableSizes.length === 0) continue;

      const maxDiscount = Math.max(...availableSizes.map(i => i.discountRate));
      const minPrice = Math.min(...availableSizes.map(i => i.salePrice));

      if (filters?.minDiscount && maxDiscount < filters.minDiscount) continue;

      results.push({
        ...product,
        availableSizes,
        maxDiscount,
        minPrice
      });
    }

    return results;
  }

  /**
   * GDI (Good Deal Index / 가성비 지수) Calculation
   * 
   * Formula: GDI = w1*sizeMatchScore + w2*discountScore + w3*stockScore
   * 
   * Default weights (balanced mode):
   *   - sizeMatchScore: 45% (w1=0.45)
   *   - discountScore: 35% (w2=0.35)
   *   - stockScore: 20% (w3=0.20)
   * 
   * Discount priority mode: w1=0.30, w2=0.55, w3=0.15
   * Stock priority mode: w1=0.35, w2=0.25, w3=0.40
   * 
   * Score calculations:
   *   - sizeMatchScore = (내 사이즈 상품 수 / 선택 브랜드 전체 상품 수) * 100
   *   - discountScore = (평균 할인율 / 70) * 100 (normalized, max 70% assumed)
   *   - stockScore = min(평균 재고 / 10, 1) * 100 (normalized, capped at 10)
   */
  async getOutletRecommendations(
    size?: string, 
    brands?: string[], 
    weightMode: 'discount' | 'stock' | 'balanced' = 'balanced'
  ): Promise<OutletRecommendation[]> {
    const outlets = OUTLETS; // Use OUTLETS directly for extended properties
    const recommendations: OutletRecommendation[] = [];

    // Weight configurations based on mode
    const weights = {
      balanced: { size: 0.45, discount: 0.35, stock: 0.20 },
      discount: { size: 0.30, discount: 0.55, stock: 0.15 },
      stock: { size: 0.35, discount: 0.25, stock: 0.40 },
    };
    const w = weights[weightMode];

    for (const outlet of outlets) {
      // Get all products for this outlet (without size filter first)
      let allOutletInventory = INVENTORY.filter((item: InventoryItem) => item.outletId === outlet.id);
      
      // Filter by brands if specified
      if (brands && brands.length > 0) {
        const brandProductIds = new Set(
          PRODUCTS.filter((p: Product) => brands.includes(p.brand)).map((p: Product) => p.id)
        );
        allOutletInventory = allOutletInventory.filter((item: InventoryItem) => brandProductIds.has(item.productId));
      }

      // Get unique products for total brand products count
      const allProductIds = new Set(allOutletInventory.map((item: InventoryItem) => item.productId));
      const totalBrandProducts = allProductIds.size;

      if (totalBrandProducts === 0) continue;

      // Get size-matched products
      let sizeMatchedInventory = allOutletInventory;
      if (size) {
        sizeMatchedInventory = allOutletInventory.filter(
          (item: InventoryItem) => item.size === size && item.quantity > 0
        );
      }

      const matchedProductIds = new Set(sizeMatchedInventory.map((item: InventoryItem) => item.productId));
      const matchingProducts = matchedProductIds.size;

      // Skip if no matching products when size is specified
      if (size && matchingProducts === 0) continue;

      // Calculate average discount for matched products
      const discountValues = sizeMatchedInventory.map((item: InventoryItem) => item.discountRate);
      const avgDiscount = discountValues.length > 0 
        ? Math.round(discountValues.reduce((a: number, b: number) => a + b, 0) / discountValues.length)
        : 0;

      // Calculate average stock for matched products
      const stockValues = sizeMatchedInventory.map((item: InventoryItem) => item.quantity);
      const avgStock = stockValues.length > 0
        ? stockValues.reduce((a: number, b: number) => a + b, 0) / stockValues.length
        : 0;

      // Count low stock items (quantity <= 2)
      const lowStockCount = sizeMatchedInventory.filter((item: InventoryItem) => item.quantity > 0 && item.quantity <= 2).length;

      // Calculate GDI scores
      const sizeMatchScore = Math.round((matchingProducts / totalBrandProducts) * 100);
      const discountScore = Math.round(Math.min((avgDiscount / 70) * 100, 100)); // Cap at 100
      const stockScore = Math.round(Math.min((avgStock / 10) * 100, 100)); // Cap at 100

      // Final GDI score
      const valueScore = Math.round(
        w.size * sizeMatchScore + 
        w.discount * discountScore + 
        w.stock * stockScore
      );

      recommendations.push({
        outlet: {
          id: outlet.id,
          name: outlet.name,
          location: outlet.location,
          image: outlet.image,
          isPremium: outlet.isPremium,
          city: outlet.city,
        },
        matchingProducts,
        totalBrandProducts,
        avgDiscount,
        lowStockCount,
        sizeMatchScore,
        discountScore,
        stockScore,
        valueScore,
      });
    }

    // Sort by value score descending
    recommendations.sort((a, b) => b.valueScore - a.valueScore);

    // Return top 3
    return recommendations.slice(0, 3);
  }
}

export const storage = new MemStorage();
