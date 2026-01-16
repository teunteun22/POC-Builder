import { Header } from "@/components/Header";
import { SizeHunterBar } from "@/components/SizeHunterBar";
import { ProductCard } from "@/components/ProductCard";
import { useAllProducts, useBrands, useCategories } from "@/hooks/use-shop";
import { useState, useMemo, useEffect } from "react";
import { useSearch } from "wouter";
import { Loader2, SlidersHorizontal, X, ChevronDown, Crosshair } from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function Browse() {
  const searchString = useSearch();
  
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedBrand, setSelectedBrand] = useState<string | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [minDiscount, setMinDiscount] = useState<number | undefined>();
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const category = params.get("category") || undefined;
    const brand = params.get("brand") || undefined;
    const size = params.get("size") || undefined;
    const discount = params.get("minDiscount") ? Number(params.get("minDiscount")) : undefined;
    
    setSelectedCategory(category);
    setSelectedBrand(brand);
    setSelectedSize(size);
    setMinDiscount(discount);
  }, [searchString]);

  const { data: brands } = useBrands();
  const { data: categories } = useCategories();

  const { data: products, isLoading, error } = useAllProducts({
    size: selectedSize,
    brand: selectedBrand,
    category: selectedCategory,
    minDiscount: minDiscount,
  });

  const pageTitle = useMemo(() => {
    if (selectedBrand) return selectedBrand;
    if (selectedCategory) return selectedCategory;
    return "전체 상품";
  }, [selectedBrand, selectedCategory]);

  const clearFilters = () => {
    setSelectedSize(undefined);
    setSelectedBrand(undefined);
    setSelectedCategory(undefined);
    setMinDiscount(undefined);
  };

  const hasActiveFilters = selectedSize || selectedBrand || selectedCategory || minDiscount;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="bg-secondary border-b border-border/50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-display text-4xl font-bold text-primary mb-2" data-testid="text-browse-title">
            {pageTitle}
          </h1>
          <p className="text-muted-foreground">
            경기도 아울렛 재고를 한눈에 확인하세요
          </p>
        </div>
      </div>

      <SizeHunterBar 
        selectedSize={selectedSize} 
        onSelectSize={setSelectedSize}
        availableSizes={["XS", "S", "M", "L", "XL", "230", "240", "250", "260", "270", "280", "ONE"]}
      />

      <main className="container mx-auto px-4 pb-20 flex-1">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold" data-testid="text-product-count">
            {isLoading ? "로딩 중..." : `${products?.length || 0}개 상품`}
          </h2>
          
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
              data-testid="button-toggle-filters"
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

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-accent animate-spin mb-4" />
            <p className="text-muted-foreground font-medium">상품을 불러오는 중...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-destructive font-medium mb-2">상품을 불러올 수 없습니다.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="text-sm underline hover:text-primary"
              data-testid="button-retry"
            >
              다시 시도
            </button>
          </div>
        ) : products?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-accent/30 rounded-xl bg-accent/5">
            <Crosshair className="w-12 h-12 text-accent/50 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-foreground">
              {selectedSize 
                ? `${selectedSize} 사이즈 재고가 없습니다`
                : "조건에 맞는 상품이 없습니다"
              }
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              {selectedSize 
                ? "다른 아울렛이나 사이즈를 선택해보세요. 원하는 사이즈 재고가 있는 매장을 찾을 수 있습니다."
                : "필터 조건을 변경하거나 다른 카테고리를 확인해보세요."
              }
            </p>
            <Button 
              onClick={clearFilters}
              variant="default"
              data-testid="button-clear-filter"
            >
              필터 초기화
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products?.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.02 }}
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
