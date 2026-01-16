import rawInventoryData from './outlet_inventory_1768534635001.json';
import type { Product, InventoryItem, OutletProduct, ProductFilters, OutletRecommendation } from '@shared/schema';

interface RawOutletInventory {
  outlet: {
    outlet_id: string;
    outlet_name: string;
    operator: string;
    outlet_type: string;
    city: string;
  };
  products: Array<{
    product_id: string;
    title: string;
    brand: string;
    main_category: string;
    sub_category: string;
    season: string;
    msrp_krw: number;
    discount_rate_pct: number;
    sale_price_krw: number;
    total_stock: number;
    sizes_in_stock: string;
    sizes_all: string;
    image_url: string;
    last_updated: string;
  }>;
}

const inventoryData = rawInventoryData as RawOutletInventory[];

const outletImages: Record<string, string> = {
  "2001_BUNDANG": "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070",
  "HYUNDAI_GIMPO": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070",
  "LOTTE_GWANGMYEONG": "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=2070",
  "LOTTE_ICHEON": "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&q=80&w=2070",
  "NC_PYEONGCHON": "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070",
  "SS_PAJU": "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=2070",
  "SS_SIHEUNG": "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&q=80&w=2070",
  "SS_YEOJU": "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070",
};

const brandToImage: Record<string, string> = {
  "Nike": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
  "Adidas": "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&q=80&w=1000",
  "Coach": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000",
  "FILA": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
  "New Balance": "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000",
  "Polo Ralph Lauren": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1000",
  "The North Face": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1000",
  "Under Armour": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=1000",
  "Puma": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
  "default": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
};

const categoryToImage: Record<string, string> = {
  "신발": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
  "의류": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
  "가방": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000",
  "액세서리": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000",
  "아우터": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1000",
};

function getProductImage(brand: string, category: string): string {
  return brandToImage[brand] || categoryToImage[category] || brandToImage["default"];
}

export interface ExtendedOutlet {
  id: string;
  name: string;
  location: string;
  image?: string;
  isPremium: boolean;
  city: string;
}

export const OUTLETS: ExtendedOutlet[] = inventoryData.map((item) => ({
  id: item.outlet.outlet_id,
  name: item.outlet.outlet_name,
  location: item.outlet.city,
  image: outletImages[item.outlet.outlet_id] || outletImages["SS_YEOJU"],
  isPremium: item.outlet.outlet_type === "프리미엄",
  city: item.outlet.city,
}));

const productMap = new Map<string, Product>();

inventoryData.forEach((outletData) => {
  outletData.products.forEach((p) => {
    if (!productMap.has(p.product_id)) {
      productMap.set(p.product_id, {
        id: p.product_id,
        brand: p.brand,
        category: p.main_category,
        season: p.season,
        name: p.title,
        originalPrice: p.msrp_krw,
        images: [getProductImage(p.brand, p.main_category)],
        description: p.sub_category,
      });
    }
  });
});

export const PRODUCTS: Product[] = Array.from(productMap.values());

const inventoryItems: InventoryItem[] = [];

inventoryData.forEach((outletData) => {
  const outletId = outletData.outlet.outlet_id;
  
  outletData.products.forEach((p) => {
    const sizesInStock = p.sizes_in_stock ? p.sizes_in_stock.split(",").filter(s => s.trim()) : [];
    const sizesAll = p.sizes_all ? p.sizes_all.split(",").filter(s => s.trim()) : [];
    
    sizesAll.forEach((size) => {
      const trimmedSize = size.trim();
      const inStock = sizesInStock.includes(trimmedSize);
      
      const baseQuantity = inStock 
        ? Math.ceil(p.total_stock / Math.max(sizesInStock.length, 1))
        : 0;
      
      inventoryItems.push({
        outletId,
        productId: p.product_id,
        size: trimmedSize,
        quantity: baseQuantity,
        discountRate: p.discount_rate_pct,
        salePrice: p.sale_price_krw,
      });
    });
  });
});

export const INVENTORY: InventoryItem[] = inventoryItems;

export const BRANDS = Array.from(new Set(PRODUCTS.map(p => p.brand))).sort();

export const CATEGORIES = Array.from(new Set(PRODUCTS.map(p => p.category))).sort();

export function getOutlets(): ExtendedOutlet[] {
  return OUTLETS;
}

export function getOutlet(id: string): ExtendedOutlet | undefined {
  return OUTLETS.find(o => o.id === id);
}

export function getOutletProducts(outletId: string, filters: ProductFilters): OutletProduct[] {
  const outletInventory = INVENTORY.filter(inv => inv.outletId === outletId);
  
  const productInventoryMap = new Map<string, InventoryItem[]>();
  outletInventory.forEach(inv => {
    if (!productInventoryMap.has(inv.productId)) {
      productInventoryMap.set(inv.productId, []);
    }
    productInventoryMap.get(inv.productId)!.push(inv);
  });

  const outletProducts: OutletProduct[] = [];

  productInventoryMap.forEach((inventoryList, productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    if (filters.brand && product.brand !== filters.brand) return;
    if (filters.category && product.category !== filters.category) return;

    const availableSizes = inventoryList.map(inv => ({
      size: inv.size,
      quantity: inv.quantity,
      salePrice: inv.salePrice,
      discountRate: inv.discountRate,
    }));

    if (filters.size) {
      const hasSize = availableSizes.some(s => s.size === filters.size && s.quantity > 0);
      if (!hasSize) return;
    }

    const maxDiscount = Math.max(...availableSizes.map(s => s.discountRate));
    if (filters.minDiscount && maxDiscount < filters.minDiscount) return;

    const minPrice = Math.min(...availableSizes.map(s => s.salePrice));

    outletProducts.push({
      ...product,
      availableSizes,
      maxDiscount,
      minPrice,
    });
  });

  return outletProducts.sort((a, b) => b.maxDiscount - a.maxDiscount);
}

export function getAllProducts(filters: ProductFilters): OutletProduct[] {
  const productInventoryMap = new Map<string, InventoryItem[]>();
  
  INVENTORY.forEach(inv => {
    if (!productInventoryMap.has(inv.productId)) {
      productInventoryMap.set(inv.productId, []);
    }
    productInventoryMap.get(inv.productId)!.push(inv);
  });

  const allProducts: OutletProduct[] = [];

  productInventoryMap.forEach((inventoryList, productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    if (filters.brand && product.brand !== filters.brand) return;
    if (filters.category && product.category !== filters.category) return;

    const sizeMap = new Map<string, { quantity: number; salePrice: number; discountRate: number }>();
    
    inventoryList.forEach(inv => {
      const existing = sizeMap.get(inv.size);
      if (!existing || inv.quantity > existing.quantity) {
        sizeMap.set(inv.size, {
          quantity: inv.quantity,
          salePrice: inv.salePrice,
          discountRate: inv.discountRate,
        });
      }
    });

    const availableSizes = Array.from(sizeMap.entries()).map(([size, data]) => ({
      size,
      ...data,
    }));

    if (filters.size) {
      const hasSize = availableSizes.some(s => s.size === filters.size && s.quantity > 0);
      if (!hasSize) return;
    }

    const maxDiscount = Math.max(...availableSizes.map(s => s.discountRate));
    if (filters.minDiscount && maxDiscount < filters.minDiscount) return;

    const minPrice = Math.min(...availableSizes.map(s => s.salePrice));

    allProducts.push({
      ...product,
      availableSizes,
      maxDiscount,
      minPrice,
    });
  });

  return allProducts.sort((a, b) => b.maxDiscount - a.maxDiscount);
}

export function getRecommendations(
  selectedBrands: string[],
  selectedSize: string,
  weightMode: 'balanced' | 'discount' | 'stock'
): OutletRecommendation[] {
  const weights = {
    balanced: { size: 0.45, discount: 0.35, stock: 0.20 },
    discount: { size: 0.30, discount: 0.50, stock: 0.20 },
    stock: { size: 0.30, discount: 0.20, stock: 0.50 },
  };

  const w = weights[weightMode];
  const results: OutletRecommendation[] = [];

  OUTLETS.forEach(outlet => {
    const outletInventory = INVENTORY.filter(inv => inv.outletId === outlet.id);
    
    const brandProducts = outletInventory.filter(inv => {
      const product = PRODUCTS.find(p => p.id === inv.productId);
      return product && selectedBrands.includes(product.brand);
    });

    if (brandProducts.length === 0) return;

    const totalBrandProducts = new Set(brandProducts.map(inv => inv.productId)).size;
    
    const sizeMatchingProducts = brandProducts.filter(
      inv => inv.size === selectedSize && inv.quantity > 0
    );
    const matchingProducts = new Set(sizeMatchingProducts.map(inv => inv.productId)).size;
    
    const discounts = brandProducts.map(inv => inv.discountRate);
    const avgDiscount = discounts.reduce((a, b) => a + b, 0) / discounts.length;
    
    const lowStockItems = sizeMatchingProducts.filter(inv => inv.quantity > 0 && inv.quantity <= 2);
    const lowStockCount = lowStockItems.length;
    
    const avgStock = sizeMatchingProducts.length > 0
      ? sizeMatchingProducts.reduce((a, b) => a + b.quantity, 0) / sizeMatchingProducts.length
      : 0;
    
    const sizeMatchScore = totalBrandProducts > 0 
      ? (matchingProducts / totalBrandProducts) * 100 
      : 0;
    const discountScore = avgDiscount;
    const stockScore = Math.min(avgStock * 10, 100);
    
    const valueScore = 
      w.size * sizeMatchScore + 
      w.discount * discountScore + 
      w.stock * stockScore;

    results.push({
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
      avgDiscount: Math.round(avgDiscount),
      lowStockCount,
      sizeMatchScore: Math.round(sizeMatchScore),
      discountScore: Math.round(discountScore),
      stockScore: Math.round(stockScore),
      valueScore: Math.round(valueScore),
    });
  });

  return results.sort((a, b) => b.valueScore - a.valueScore).slice(0, 3);
}
