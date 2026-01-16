import { Outlet, Product, InventoryItem } from "@shared/schema";

export const OUTLETS: Outlet[] = [
  {
    id: "yeoju-premium",
    name: "Yeoju Premium Outlet",
    location: "Yeoju, Gyeonggi-do",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "paju-premium",
    name: "Paju Premium Outlet",
    location: "Paju, Gyeonggi-do",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3d9f?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "gimpo-hyundai",
    name: "Gimpo Hyundai Premium Outlet",
    location: "Gimpo, Gyeonggi-do",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p001",
    brand: "Nike",
    category: "Footwear",
    season: "2023 F/W",
    name: "Air Force 1 '07",
    originalPrice: 139000,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000"],
    description: "The radiance lives on in the Nike Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best.",
  },
  {
    id: "p002",
    brand: "Polo Ralph Lauren",
    category: "Apparel",
    season: "2023 S/S",
    name: "Classic Fit Oxford Shirt",
    originalPrice: 199000,
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1000"],
    description: "A pillar of Polo style since it was first introduced, the Oxford shirt is a versatile staple.",
  },
  {
    id: "p003",
    brand: "Adidas",
    category: "Apparel",
    season: "2023 F/W",
    name: "Adicolor Classics Firebird Track Top",
    originalPrice: 109000,
    images: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1000"],
    description: "A track jacket with authentic 3-Stripes style.",
  },
  {
    id: "p004",
    brand: "Lululemon",
    category: "Activewear",
    season: "2024 S/S",
    name: "Align High-Rise Pant 25\"",
    originalPrice: 138000,
    images: ["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000"],
    description: "Lightweight, buttery-soft Nulu™ fabric wicks sweat and is four-way stretch.",
  },
  {
    id: "p005",
    brand: "Theory",
    category: "Apparel",
    season: "2023 F/W",
    name: "Zaine Pant in Precision Ponte",
    originalPrice: 298000,
    images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=1000"],
    description: "A polished pant with a slim, straight leg.",
  },
];

export const INVENTORY: InventoryItem[] = [
  // Yeoju - Nike Air Force 1
  { outletId: "yeoju-premium", productId: "p001", size: "260", quantity: 5, discountRate: 30, salePrice: 97300 },
  { outletId: "yeoju-premium", productId: "p001", size: "265", quantity: 1, discountRate: 30, salePrice: 97300 }, // Scarcity
  { outletId: "yeoju-premium", productId: "p001", size: "270", quantity: 0, discountRate: 30, salePrice: 97300 }, // Sold out
  
  // Yeoju - Polo Shirt
  { outletId: "yeoju-premium", productId: "p002", size: "M", quantity: 10, discountRate: 40, salePrice: 119400 },
  { outletId: "yeoju-premium", productId: "p002", size: "L", quantity: 2, discountRate: 40, salePrice: 119400 }, // Scarcity

  // Paju - Adidas Track Top
  { outletId: "paju-premium", productId: "p003", size: "S", quantity: 8, discountRate: 50, salePrice: 54500 },
  { outletId: "paju-premium", productId: "p003", size: "M", quantity: 1, discountRate: 50, salePrice: 54500 }, // Scarcity
  { outletId: "paju-premium", productId: "p003", size: "L", quantity: 5, discountRate: 50, salePrice: 54500 },

  // Gimpo - Lululemon Align
  { outletId: "gimpo-hyundai", productId: "p004", size: "4", quantity: 3, discountRate: 20, salePrice: 110400 },
  { outletId: "gimpo-hyundai", productId: "p004", size: "6", quantity: 0, discountRate: 20, salePrice: 110400 }, // Sold out

  // Yeoju - Theory Pant
  { outletId: "yeoju-premium", productId: "p005", size: "30", quantity: 2, discountRate: 60, salePrice: 119200 }, // Big discount, low stock
  { outletId: "yeoju-premium", productId: "p005", size: "32", quantity: 4, discountRate: 60, salePrice: 119200 },
];
