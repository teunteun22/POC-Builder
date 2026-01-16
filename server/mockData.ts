import { Outlet, Product, InventoryItem } from "@shared/schema";

export const OUTLETS: Outlet[] = [
  {
    id: "yeoju-premium",
    name: "여주 프리미엄 아울렛",
    location: "경기도 여주시",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "paju-premium",
    name: "파주 프리미엄 아울렛",
    location: "경기도 파주시",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3d9f?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "gimpo-hyundai",
    name: "김포 현대 프리미엄 아울렛",
    location: "경기도 김포시",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "icheon-lotte",
    name: "이천 롯데 아울렛",
    location: "경기도 이천시",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "anseong-starfield",
    name: "안성 스타필드",
    location: "경기도 안성시",
    image: "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&q=80&w=2070",
  },
];

export const PRODUCTS: Product[] = [
  // Nike
  {
    id: "nike-001",
    brand: "Nike",
    category: "신발",
    season: "2024 S/S",
    name: "에어 포스 1 '07",
    originalPrice: 139000,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000"],
    description: "클래식한 화이트 스니커즈의 대명사",
  },
  {
    id: "nike-002",
    brand: "Nike",
    category: "신발",
    season: "2024 S/S",
    name: "에어맥스 97",
    originalPrice: 199000,
    images: ["https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1000"],
    description: "아이코닉한 웨이브 디자인",
  },
  {
    id: "nike-003",
    brand: "Nike",
    category: "신발",
    season: "2023 F/W",
    name: "덩크 로우 레트로",
    originalPrice: 159000,
    images: ["https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&q=80&w=1000"],
    description: "복고풍 농구화 스타일",
  },
  {
    id: "nike-004",
    brand: "Nike",
    category: "의류",
    season: "2024 S/S",
    name: "테크 플리스 조거 팬츠",
    originalPrice: 129000,
    images: ["https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=1000"],
    description: "따뜻하고 스타일리시한 조거팬츠",
  },
  // Adidas
  {
    id: "adidas-001",
    brand: "Adidas",
    category: "신발",
    season: "2024 S/S",
    name: "스탠스미스",
    originalPrice: 129000,
    images: ["https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&q=80&w=1000"],
    description: "테니스에서 스트릿으로",
  },
  {
    id: "adidas-002",
    brand: "Adidas",
    category: "신발",
    season: "2023 F/W",
    name: "삼바 OG",
    originalPrice: 139000,
    images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=1000"],
    description: "트렌디한 축구화 스타일",
  },
  {
    id: "adidas-003",
    brand: "Adidas",
    category: "의류",
    season: "2024 S/S",
    name: "트레포일 후디",
    originalPrice: 99000,
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000"],
    description: "클래식한 트레포일 로고",
  },
  {
    id: "adidas-004",
    brand: "Adidas",
    category: "의류",
    season: "2023 F/W",
    name: "파이어버드 트랙 재킷",
    originalPrice: 109000,
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1000"],
    description: "레트로 감성의 트랙 재킷",
  },
  // Polo Ralph Lauren
  {
    id: "polo-001",
    brand: "Polo Ralph Lauren",
    category: "의류",
    season: "2024 S/S",
    name: "클래식 핏 옥스포드 셔츠",
    originalPrice: 199000,
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1000"],
    description: "타임리스한 옥스포드 셔츠",
  },
  {
    id: "polo-002",
    brand: "Polo Ralph Lauren",
    category: "의류",
    season: "2024 S/S",
    name: "슬림핏 메쉬 폴로",
    originalPrice: 159000,
    images: ["https://images.unsplash.com/photo-1625910513413-5fc45b7c8a68?auto=format&fit=crop&q=80&w=1000"],
    description: "시그니처 포니 자수",
  },
  {
    id: "polo-003",
    brand: "Polo Ralph Lauren",
    category: "의류",
    season: "2023 F/W",
    name: "케이블 니트 스웨터",
    originalPrice: 289000,
    images: ["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=1000"],
    description: "고급스러운 케이블 니트",
  },
  // Theory
  {
    id: "theory-001",
    brand: "Theory",
    category: "의류",
    season: "2024 S/S",
    name: "제인 팬츠",
    originalPrice: 298000,
    images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=1000"],
    description: "슬림 스트레이트 실루엣",
  },
  {
    id: "theory-002",
    brand: "Theory",
    category: "의류",
    season: "2023 F/W",
    name: "클레르몽 블레이저",
    originalPrice: 598000,
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1000"],
    description: "미니멀한 테일러드 블레이저",
  },
  // Lululemon
  {
    id: "lulu-001",
    brand: "Lululemon",
    category: "스포츠웨어",
    season: "2024 S/S",
    name: "얼라인 하이라이즈 레깅스 25\"",
    originalPrice: 138000,
    images: ["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000"],
    description: "버터처럼 부드러운 누루 원단",
  },
  {
    id: "lulu-002",
    brand: "Lululemon",
    category: "스포츠웨어",
    season: "2024 S/S",
    name: "스위프틀리 테크 롱슬리브",
    originalPrice: 108000,
    images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1000"],
    description: "러닝을 위한 기능성 상의",
  },
  // New Balance
  {
    id: "nb-001",
    brand: "New Balance",
    category: "신발",
    season: "2024 S/S",
    name: "574 클래식",
    originalPrice: 119000,
    images: ["https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000"],
    description: "데일리 스니커즈의 정석",
  },
  {
    id: "nb-002",
    brand: "New Balance",
    category: "신발",
    season: "2023 F/W",
    name: "990v5",
    originalPrice: 299000,
    images: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000"],
    description: "메이드 인 USA 프리미엄",
  },
  // Tommy Hilfiger
  {
    id: "tommy-001",
    brand: "Tommy Hilfiger",
    category: "의류",
    season: "2024 S/S",
    name: "에센셜 로고 티셔츠",
    originalPrice: 79000,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1000"],
    description: "아이코닉한 플래그 로고",
  },
  {
    id: "tommy-002",
    brand: "Tommy Hilfiger",
    category: "의류",
    season: "2023 F/W",
    name: "퍼프 재킷",
    originalPrice: 299000,
    images: ["https://images.unsplash.com/photo-1544923246-77307dd628b8?auto=format&fit=crop&q=80&w=1000"],
    description: "따뜻한 경량 패딩",
  },
  // Calvin Klein
  {
    id: "ck-001",
    brand: "Calvin Klein",
    category: "의류",
    season: "2024 S/S",
    name: "모던 코튼 브라렛",
    originalPrice: 59000,
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1000"],
    description: "시그니처 밴드 디자인",
  },
  {
    id: "ck-002",
    brand: "Calvin Klein",
    category: "의류",
    season: "2023 F/W",
    name: "청바지 스트레이트 핏",
    originalPrice: 149000,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=1000"],
    description: "클래식 데님",
  },
  // Coach
  {
    id: "coach-001",
    brand: "Coach",
    category: "가방",
    season: "2024 S/S",
    name: "시그니처 캔버스 토트백",
    originalPrice: 450000,
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000"],
    description: "아이코닉한 C 시그니처",
  },
  {
    id: "coach-002",
    brand: "Coach",
    category: "가방",
    season: "2023 F/W",
    name: "태비 숄더백",
    originalPrice: 550000,
    images: ["https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=1000"],
    description: "레트로 감성의 숄더백",
  },
  // Michael Kors
  {
    id: "mk-001",
    brand: "Michael Kors",
    category: "가방",
    season: "2024 S/S",
    name: "젯 셋 트래블 토트",
    originalPrice: 398000,
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000"],
    description: "실용적인 데일리 토트백",
  },
  {
    id: "mk-002",
    brand: "Michael Kors",
    category: "액세서리",
    season: "2024 S/S",
    name: "파커 로즈골드 시계",
    originalPrice: 320000,
    images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000"],
    description: "우아한 로즈골드 컬러",
  },
  // Under Armour
  {
    id: "ua-001",
    brand: "Under Armour",
    category: "스포츠웨어",
    season: "2024 S/S",
    name: "테크 2.0 반팔 티",
    originalPrice: 39000,
    images: ["https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=1000"],
    description: "빠른 건조 기술",
  },
  {
    id: "ua-002",
    brand: "Under Armour",
    category: "신발",
    season: "2024 S/S",
    name: "HOVR 팬텀 3",
    originalPrice: 179000,
    images: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000"],
    description: "제로 그래비티 쿠셔닝",
  },
  // Puma
  {
    id: "puma-001",
    brand: "Puma",
    category: "신발",
    season: "2024 S/S",
    name: "스웨이드 클래식 XXI",
    originalPrice: 99000,
    images: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000"],
    description: "아이코닉한 스웨이드",
  },
  {
    id: "puma-002",
    brand: "Puma",
    category: "의류",
    season: "2023 F/W",
    name: "에센셜 로고 후디",
    originalPrice: 79000,
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1000"],
    description: "편안한 풀오버 후디",
  },
  // The North Face
  {
    id: "tnf-001",
    brand: "The North Face",
    category: "아우터",
    season: "2023 F/W",
    name: "1996 레트로 눕시 재킷",
    originalPrice: 399000,
    images: ["https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1000"],
    description: "700필 구스다운 충전",
  },
  {
    id: "tnf-002",
    brand: "The North Face",
    category: "아우터",
    season: "2024 S/S",
    name: "벤처 2 재킷",
    originalPrice: 199000,
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1000"],
    description: "경량 방수 재킷",
  },
];

// Generate comprehensive inventory data
function generateInventory(): InventoryItem[] {
  const inventory: InventoryItem[] = [];
  
  const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const shoeSizes = ["250", "255", "260", "265", "270", "275", "280", "285", "290"];
  const bagSizes = ["ONE SIZE"];
  const accessorySizes = ["ONE SIZE"];
  const activewearSizes = ["XS", "S", "M", "L", "XL"];
  const lululemonSizes = ["2", "4", "6", "8", "10", "12"];
  
  const outletDiscounts: Record<string, number[]> = {
    "yeoju-premium": [30, 40, 50, 60],
    "paju-premium": [25, 35, 45, 55],
    "gimpo-hyundai": [30, 40, 50],
    "icheon-lotte": [35, 45, 55, 65],
    "anseong-starfield": [20, 30, 40, 50],
  };

  PRODUCTS.forEach(product => {
    // Determine which sizes to use based on category
    let sizes: string[];
    if (product.category === "신발") {
      sizes = shoeSizes;
    } else if (product.category === "가방") {
      sizes = bagSizes;
    } else if (product.category === "액세서리") {
      sizes = accessorySizes;
    } else if (product.category === "스포츠웨어" && product.brand === "Lululemon") {
      sizes = lululemonSizes;
    } else if (product.category === "스포츠웨어") {
      sizes = activewearSizes;
    } else {
      sizes = clothingSizes;
    }
    
    // Distribute products across outlets (not every product in every outlet)
    OUTLETS.forEach(outlet => {
      // Random chance of product being in this outlet (70%)
      if (Math.random() > 0.3) {
        const discounts = outletDiscounts[outlet.id];
        const baseDiscount = discounts[Math.floor(Math.random() * discounts.length)];
        
        sizes.forEach(size => {
          // Random chance of this size being available (60%)
          if (Math.random() > 0.4) {
            // Quantity distribution: most sizes have decent stock, some scarce, some sold out
            let quantity: number;
            const rand = Math.random();
            if (rand < 0.15) {
              quantity = 0; // Sold out
            } else if (rand < 0.35) {
              quantity = Math.floor(Math.random() * 2) + 1; // 1-2 (scarce)
            } else if (rand < 0.6) {
              quantity = Math.floor(Math.random() * 3) + 3; // 3-5
            } else {
              quantity = Math.floor(Math.random() * 10) + 6; // 6-15
            }
            
            // Slight discount variation per size
            const discountVariation = Math.floor(Math.random() * 10) - 5;
            const finalDiscount = Math.max(10, Math.min(70, baseDiscount + discountVariation));
            const salePrice = Math.round(product.originalPrice * (1 - finalDiscount / 100));
            
            inventory.push({
              outletId: outlet.id,
              productId: product.id,
              size,
              quantity,
              discountRate: finalDiscount,
              salePrice,
            });
          }
        });
      }
    });
  });
  
  return inventory;
}

export const INVENTORY: InventoryItem[] = generateInventory();

// Get unique brands
export const BRANDS = Array.from(new Set(PRODUCTS.map(p => p.brand))).sort();

// Get unique categories
export const CATEGORIES = Array.from(new Set(PRODUCTS.map(p => p.category))).sort();
