import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Crosshair, TrendingUp, MapPin, Store, Sparkles, ChevronRight, Loader2, Trophy, Zap, Tag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import type { OutletRecommendation } from "@shared/schema";

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE_SIZES = ["230", "235", "240", "245", "250", "255", "260", "265", "270", "275", "280", "285", "290"];

export function OutletRecommender() {
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedBrand, setSelectedBrand] = useState<string | undefined>();
  const [sizeType, setSizeType] = useState<"clothing" | "shoes">("clothing");

  const { data: brands } = useQuery<string[]>({
    queryKey: ["/api/brands"],
  });

  const { data: recommendations, isLoading, refetch, isFetched } = useQuery<OutletRecommendation[]>({
    queryKey: ["/api/recommendations", selectedSize, selectedBrand],
    enabled: false,
  });

  const handleSearch = () => {
    if (selectedSize || selectedBrand) {
      refetch();
    }
  };

  const sizes = sizeType === "clothing" ? CLOTHING_SIZES : SHOE_SIZES;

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

        <Card className="max-w-3xl mx-auto p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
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
              <label className="text-sm font-medium text-muted-foreground mb-2 block">내 사이즈</label>
              <Select value={selectedSize || "all"} onValueChange={(v) => setSelectedSize(v === "all" ? undefined : v)}>
                <SelectTrigger data-testid="select-size">
                  <SelectValue placeholder="사이즈 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체</SelectItem>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">브랜드</label>
              <Select value={selectedBrand || "all"} onValueChange={(v) => setSelectedBrand(v === "all" ? undefined : v)}>
                <SelectTrigger data-testid="select-brand">
                  <SelectValue placeholder="브랜드 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 브랜드</SelectItem>
                  {brands?.map((brand) => (
                    <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleSearch}
                disabled={(!selectedSize && !selectedBrand) || isLoading}
                className="w-full"
                data-testid="button-recommend"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Crosshair className="w-4 h-4 mr-2" />
                )}
                추천받기
              </Button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isFetched && recommendations && recommendations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t pt-6 space-y-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-accent" />
                  <span className="font-bold text-foreground">추천 아울렛 TOP {recommendations.length}</span>
                </div>

                {recommendations.map((rec, idx) => (
                  <motion.div
                    key={rec.outlet.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link href={`/outlet/${rec.outlet.id}${selectedSize ? `?size=${selectedSize}` : ""}`}>
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group cursor-pointer" data-testid={`card-recommendation-${rec.outlet.id}`}>
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold">
                          {idx + 1}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Store className="w-4 h-4 text-muted-foreground" />
                            <span className="font-bold text-foreground">{rec.outlet.name}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{rec.outlet.location}</span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-sm">
                              <Zap className="w-4 h-4 text-accent" />
                              <span className="font-bold text-accent">{rec.matchingProducts}개</span>
                              <span className="text-muted-foreground">매칭</span>
                            </div>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              평균 {rec.avgDiscount}% 할인
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-bold text-green-600">가성비 {rec.valueScore}점</span>
                          </div>
                        </div>

                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
                className="text-center py-8 text-muted-foreground"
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
