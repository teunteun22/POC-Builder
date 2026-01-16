import { 
  Outlet, 
  Product, 
  InventoryItem, 
  OutletProduct, 
  ProductFilters 
} from "@shared/schema";
import { OUTLETS, PRODUCTS, INVENTORY } from "./mockData";

export interface IStorage {
  getOutlets(): Promise<Outlet[]>;
  getOutlet(id: string): Promise<Outlet | undefined>;
  getOutletProducts(outletId: string, filters?: ProductFilters): Promise<OutletProduct[]>;
  getAllBrands(): Promise<string[]>;
  getAllCategories(): Promise<string[]>;
  getAllProducts(filters?: ProductFilters): Promise<OutletProduct[]>;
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
}

export const storage = new MemStorage();
