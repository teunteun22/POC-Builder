import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { 
  Crosshair, 
  TrendingUp, 
  MapPin, 
  Store, 
  Sparkles, 
  ChevronRight, 
  Loader2, 
  Trophy, 
  Zap, 
  Tag,
  Info,
  AlertTriangle,
  ChevronDown,
  Crown,
  Scale,
  Percent,
  Package
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import type { OutletRecommendation } from "@shared/schema";

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE_SIZES = ["230", "235", "240", "245", "250", "255", "260", "265", "270", "275", "280", "285", "290"];

type WeightMode = 'discount' | 'stock' | 'balanced';

export function OutletRecommender() {
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sizeType, setSizeType] = useState<"clothing" | "shoes">("clothing");
  const [weightMode, setWeightMode] = useState<WeightMode>('balanced');
  const [showCriteria, setShowCriteria] = useState(false);

  const { data: brands } = useQuery<string[]>({
    queryKey: ["/api/brands"],
  });

  const queryParams = new URLSearchParams();
  if (selectedSize) queryParams.set('size', selectedSize);
  if (selectedBrands.length > 0) queryParams.set('brands', selectedBrands.join(','));
  queryParams.set('weightMode', weightMode);

  const { data: recommendations, isLoading, refetch, isFetched } = useQuery<OutletRecommendation[]>({
    queryKey: ["/api/recommendations", selectedSize, selectedBrands.join(','), weightMode],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedSize) params.set('size', selectedSize);
      if (selectedBrands.length > 0) params.set('brands', selectedBrands.join(','));
      params.set('weightMode', weightMode);
      const res = await fetch(`/api/recommendations?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch recommendations');
      return res.json();
    },
    enabled: false,
  });

  const handleSearch = () => {
    if (selectedSize || selectedBrands.length > 0) {
      refetch();
    }
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const sizes = sizeType === "clothing" ? CLOTHING_SIZES : SHOE_SIZES;

  const getWeightLabel = (mode: WeightMode) => {
    switch (mode) {
      case 'discount': return '할인율 우선';
      case 'stock': return '재고 우선';
      default: return '균형';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Smart Recommendation
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            어디로 가야 할까요?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            원하는 사이즈와 브랜드를 선택하면 가장 좋은 아울렛을 추천해 드려요
          </p>
        </motion.div>

        <Card className="max-w-4xl mx-auto p-6 md:p-8">
          {/* Size Selection Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">사이즈 종류</label>
              <Select value={sizeType} onValueChange={(v: "clothing" | "shoes") => { setSizeType(v); setSelectedSize(undefined); }}>
                <SelectTrigger data-testid="select-size-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clothing">의류</SelectItem>
                  <SelectItem value="shoes">신발</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                내 사이즈 <span className="text-destructive">*</span>
              </label>
              <Select value={selectedSize || ""} onValueChange={(v) => setSelectedSize(v || undefined)}>
                <SelectTrigger data-testid="select-size">
                  <SelectValue placeholder="사이즈 선택" />
                </SelectTrigger>
                <SelectContent>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block flex items-center gap-1">
                가중치 설정
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-sm">
                      <strong>균형:</strong> 사이즈 45% + 할인 35% + 재고 20%<br/>
                      <strong>할인율 우선:</strong> 높은 할인율 매장 우선<br/>
                      <strong>재고 우선:</strong> 재고 많은 매장 우선
                    </p>
                  </TooltipContent>
                </Tooltip>
              </label>
              <Select value={weightMode} onValueChange={(v: WeightMode) => setWeightMode(v)}>
                <SelectTrigger data-testid="select-weight-mode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="balanced">
                    <span className="flex items-center gap-2">
                      <Scale className="w-4 h-4" /> 균형
                    </span>
                  </SelectItem>
                  <SelectItem value="discount">
                    <span className="flex items-center gap-2">
                      <Percent className="w-4 h-4" /> 할인율 우선
                    </span>
                  </SelectItem>
                  <SelectItem value="stock">
                    <span className="flex items-center gap-2">
                      <Package className="w-4 h-4" /> 재고 우선
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Brand Selection */}
          <div className="mb-6">
            <label className="text-sm font-medium text-muted-foreground mb-3 block">
              관심 브랜드 (복수 선택 가능)
            </label>
            <div className="flex flex-wrap gap-2">
              {brands?.map((brand) => (
                <label
                  key={brand}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
                    ${selectedBrands.includes(brand) 
                      ? 'bg-primary/10 border-primary text-primary' 
                      : 'bg-secondary/50 border-transparent hover:bg-secondary'}
                  `}
                  data-testid={`checkbox-brand-${brand}`}
                >
                  <Checkbox 
                    checked={selectedBrands.includes(brand)}
                    onCheckedChange={() => toggleBrand(brand)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium">{brand}</span>
                </label>
              ))}
            </div>
            {selectedBrands.length > 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                {selectedBrands.length}개 브랜드 선택됨
              </p>
            )}
          </div>

          {/* Search Button */}
          <div className="flex items-center justify-between gap-4">
            <Button
              onClick={handleSearch}
              disabled={!selectedSize || isLoading}
              className="flex-1 md:flex-none md:min-w-[200px]"
              size="lg"
              data-testid="button-recommend"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Crosshair className="w-4 h-4 mr-2" />
              )}
              추천받기
            </Button>

            {/* GDI Explanation Toggle */}
            <Collapsible open={showCriteria} onOpenChange={setShowCriteria}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground" data-testid="button-show-criteria">
                  <Info className="w-4 h-4 mr-1" />
                  산출 기준
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showCriteria ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
          </div>

          {/* GDI Criteria Explanation */}
          <Collapsible open={showCriteria} onOpenChange={setShowCriteria}>
            <CollapsibleContent>
              <div className="mt-4 p-4 bg-secondary/50 rounded-lg text-sm">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  가성비 지수 (GDI) 계산 방식
                </h4>
                <p className="text-muted-foreground mb-3">
                  GDI = 사이즈 매칭 점수 × {weightMode === 'balanced' ? '45%' : weightMode === 'discount' ? '30%' : '35%'} + 
                  할인 점수 × {weightMode === 'balanced' ? '35%' : weightMode === 'discount' ? '55%' : '25%'} + 
                  재고 점수 × {weightMode === 'balanced' ? '20%' : weightMode === 'discount' ? '15%' : '40%'}
                </p>
                <ul className="space-y-1 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span><strong>사이즈 매칭:</strong> 내 사이즈 상품 수 / 전체 상품 수</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Tag className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span><strong>할인 점수:</strong> 평균 할인율 기준 (최대 70% 기준 정규화)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Package className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span><strong>재고 점수:</strong> 평균 재고량 기준 (재고 많을수록 높음)</span>
                  </li>
                </ul>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Results */}
          <AnimatePresence mode="wait">
            {isFetched && recommendations && recommendations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t pt-6 mt-6 space-y-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-accent" />
                  <span className="font-bold text-foreground">추천 아울렛 TOP 3</span>
                  {selectedBrands.length > 0 && (
                    <Badge variant="outline" className="ml-2">
                      {selectedBrands.join(', ')}
                    </Badge>
                  )}
                </div>

                {recommendations.map((rec, idx) => (
                  <motion.div
                    key={rec.outlet.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link href={`/outlet/${rec.outlet.id}${selectedSize ? `?size=${selectedSize}` : ""}`}>
                      <div 
                        className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group cursor-pointer" 
                        data-testid={`card-recommendation-${rec.outlet.id}`}
                      >
                        {/* Rank Badge */}
                        <div className={`
                          flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg shrink-0
                          ${idx === 0 ? 'bg-yellow-500/20 text-yellow-600' : 
                            idx === 1 ? 'bg-gray-400/20 text-gray-500' : 
                            'bg-amber-700/20 text-amber-700'}
                        `}>
                          {idx + 1}
                        </div>

                        {/* Outlet Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <Store className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="font-bold text-foreground">{rec.outlet.name}</span>
                            {rec.outlet.isPremium && (
                              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                                <Crown className="w-3 h-3" />
                                프리미엄
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{rec.outlet.city || rec.outlet.location}</span>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Zap className="w-3 h-3 text-accent" />
                              내 사이즈 {rec.matchingProducts}개
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              평균 {rec.avgDiscount}% 할인
                            </Badge>
                            {rec.lowStockCount > 0 && (
                              <Badge variant="destructive" className="flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                재고 임박 {rec.lowStockCount}개
                              </Badge>
                            )}
                          </div>

                          {/* GDI Score */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 px-3 py-1 bg-green-500/10 rounded-full">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="font-bold text-green-600">
                                가성비 {rec.valueScore}점
                              </span>
                            </div>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs">
                                <p className="text-sm">
                                  사이즈 매칭: {rec.sizeMatchScore}점<br/>
                                  할인 점수: {rec.discountScore}점<br/>
                                  재고 점수: {rec.stockScore}점
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </div>

                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 hidden md:block" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {isFetched && recommendations && recommendations.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8 text-muted-foreground border-t mt-6"
              >
                <Crosshair className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>조건에 맞는 상품이 있는 아울렛이 없습니다.</p>
                <p className="text-sm">다른 사이즈나 브랜드를 선택해보세요.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </section>
  );
}
