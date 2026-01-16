import { useParams, Link } from "wouter";
import { useOutlet, useOutletProducts } from "@/hooks/use-shop";
import { Header } from "@/components/Header";
import { SizeHunterBar } from "@/components/SizeHunterBar";
import { ProductCard } from "@/components/ProductCard";
import { useState } from "react";
import { Loader2, ArrowLeft, SlidersHorizontal, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function OutletDetails() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  
  // Fetch Outlet Info
  const { data: outlet, isLoading: loadingOutlet } = useOutlet(id || "");
  
  // Fetch Products with filters
  const { data: products, isLoading: loadingProducts, error } = useOutletProducts(id || "", {
    size: selectedSize
  });

  if (!id) return <div>잘못된 매장 ID입니다</div>;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Outlet Header */}
      <div className="bg-secondary border-b border-border/50">
        <div className="container mx-auto px-4 py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary mb-4 transition-colors" data-testid="link-back">
            <ArrowLeft className="w-4 h-4" />
            매장 목록으로
          </Link>
          
          {loadingOutlet ? (
            <div className="h-10 w-64 bg-gray-200 animate-pulse rounded-lg" />
          ) : outlet ? (
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl font-bold text-primary mb-2" data-testid="text-outlet-name">{outlet.name}</h1>
                <p className="text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  실시간 재고 • {outlet.location}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Sticky Size Hunter Filter */}
      <SizeHunterBar 
        selectedSize={selectedSize} 
        onSelectSize={setSelectedSize}
        availableSizes={["XS", "S", "M", "L", "XL", "XXL", "250", "255", "260", "265", "270", "275", "280"]}
      />

      <main className="container mx-auto px-4 pb-20 flex-1">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold" data-testid="text-product-count">
            {loadingProducts ? "로딩 중..." : `${products?.length || 0}개 상품`}
          </h2>
          <button className="flex items-center gap-2 text-sm font-bold border border-border px-4 py-2 rounded-lg hover:bg-secondary transition-colors" data-testid="button-more-filters">
            <SlidersHorizontal className="w-4 h-4" />
            추가 필터
          </button>
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-[4/5] bg-secondary animate-pulse rounded-xl" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-border rounded-xl">
            <AlertTriangle className="w-12 h-12 text-destructive mb-4" />
            <h3 className="text-lg font-bold mb-2">상품을 불러올 수 없습니다</h3>
            <p className="text-muted-foreground mb-6">재고 정보를 가져오는 중 오류가 발생했습니다.</p>
            <button onClick={() => window.location.reload()} className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold" data-testid="button-retry">
              다시 시도
            </button>
          </div>
        ) : products?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-border rounded-xl">
            <h3 className="text-xl font-bold mb-2">상품을 찾을 수 없습니다</h3>
            <p className="text-muted-foreground mb-6">
              다른 사이즈를 선택하거나 필터를 초기화해 보세요.
            </p>
            <button 
              onClick={() => setSelectedSize(undefined)}
              className="text-accent font-bold hover:underline"
              data-testid="button-clear-filter"
            >
              사이즈 필터 해제
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {products?.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <ProductCard product={product} filterSize={selectedSize} />
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
