import { useParams, Link } from "wouter";
import { useOutlet, useOutletProducts, useBrands, useCategories } from "@/hooks/use-shop";
import { Header } from "@/components/Header";
import { SizeHunterBar } from "@/components/SizeHunterBar";
import { ProductCard } from "@/components/ProductCard";
import { useState } from "react";
import { Loader2, ArrowLeft, SlidersHorizontal, AlertTriangle, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function OutletDetails() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedBrand, setSelectedBrand] = useState<string | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [minDiscount, setMinDiscount] = useState<number | undefined>();
  const [showFilters, setShowFilters] = useState(false);
  
  const { data: brands } = useBrands();
  const { data: categories } = useCategories();
  
  // Fetch Outlet Info
  const { data: outlet, isLoading: loadingOutlet } = useOutlet(id || "");
  
  // Fetch Products with filters
  const { data: products, isLoading: loadingProducts, error } = useOutletProducts(id || "", {
    size: selectedSize,
    brand: selectedBrand,
    category: selectedCategory,
    minDiscount: minDiscount,
  });
  
  const clearFilters = () => {
    setSelectedSize(undefined);
    setSelectedBrand(undefined);
    setSelectedCategory(undefined);
    setMinDiscount(undefined);
  };

  const hasActiveFilters = selectedSize || selectedBrand || selectedCategory || minDiscount;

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
        availableSizes={["XS", "S", "M", "L", "XL", "230", "240", "250", "260", "270", "280", "ONE"]}
      />

      <main className="container mx-auto px-4 pb-20 flex-1">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold" data-testid="text-product-count">
            {loadingProducts ? "로딩 중..." : `${products?.length || 0}개 상품`}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
              data-testid="button-more-filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
              필터
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>
            
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground hover:text-destructive"
                data-testid="button-clear-all-filters"
              >
                <X className="w-4 h-4 mr-1" />
                필터 초기화
              </Button>
            )}
          </div>
        </div>
        
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-4 bg-secondary/50 rounded-xl border border-border/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">브랜드</label>
                <Select value={selectedBrand || "all"} onValueChange={(v) => setSelectedBrand(v === "all" ? undefined : v)}>
                  <SelectTrigger data-testid="select-brand">
                    <SelectValue placeholder="전체 브랜드" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 브랜드</SelectItem>
                    {brands?.map((brand) => (
                      <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">카테고리</label>
                <Select value={selectedCategory || "all"} onValueChange={(v) => setSelectedCategory(v === "all" ? undefined : v)}>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue placeholder="전체 카테고리" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 카테고리</SelectItem>
                    {categories?.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">할인율</label>
                <Select value={minDiscount?.toString() || "all"} onValueChange={(v) => setMinDiscount(v === "all" ? undefined : Number(v))}>
                  <SelectTrigger data-testid="select-discount">
                    <SelectValue placeholder="전체" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="30">30% 이상</SelectItem>
                    <SelectItem value="40">40% 이상</SelectItem>
                    <SelectItem value="50">50% 이상</SelectItem>
                    <SelectItem value="60">60% 이상</SelectItem>
                    <SelectItem value="70">70% 이상</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button
                  variant="default"
                  className="w-full"
                  onClick={() => setShowFilters(false)}
                  data-testid="button-apply-filters"
                >
                  필터 적용
                </Button>
              </div>
            </div>
          </motion.div>
        )}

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
