import { Outlet, Product, InventoryItem } from "@shared/schema";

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

import rawInventoryData from '../attached_assets/outlet_inventory_1768534635001.json';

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

const categoryToImage: Record<string, string> = {
  "신발": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
  "의류": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
  "가방": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000",
  "액세서리": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000",
  "아우터": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1000",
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

function getProductImage(brand: string, category: string): string {
  return brandToImage[brand] || categoryToImage[category] || brandToImage["default"];
}

// Extended outlet type with premium status
interface ExtendedOutlet {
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
