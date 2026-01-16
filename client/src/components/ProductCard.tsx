import { OutletProduct } from "@shared/schema";
import { motion } from "framer-motion";
import { Flame, Clock, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: OutletProduct;
  filterSize?: string;
}

function formatKRW(price: number): string {
  return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

export function ProductCard({ product, filterSize }: ProductCardProps) {
  const relevantSizes = filterSize 
    ? product.availableSizes.filter(s => s.size === filterSize)
    : product.availableSizes;

  const totalQuantity = relevantSizes.reduce((acc, curr) => acc + curr.quantity, 0);
  const availableSizesWithStock = relevantSizes.filter(s => s.quantity > 0);
  
  const displayPrice = relevantSizes.length > 0 
    ? Math.min(...relevantSizes.map(s => s.salePrice))
    : product.minPrice;
  const maxDiscount = relevantSizes.length > 0
    ? Math.max(...relevantSizes.map(s => s.discountRate))
    : product.maxDiscount;

  const scarceSizes = relevantSizes.filter(s => s.quantity > 0 && s.quantity <= 2);
  const isUrgent = filterSize 
    ? totalQuantity > 0 && totalQuantity <= 2
    : scarceSizes.length > 0;

  const getStockStatusForSize = (quantity: number) => {
    if (quantity === 0) return { label: "품절", style: "bg-muted text-muted-foreground line-through" };
    if (quantity <= 2) return { label: `${quantity}개`, style: "bg-accent/10 text-accent border-accent font-bold" };
    return { label: "재고 있음", style: "bg-secondary text-secondary-foreground border-border" };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-card rounded-xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-200 p-4"
      data-testid={`card-product-${product.id}`}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1 flex-wrap">
              <span className="font-bold text-foreground">{product.brand}</span>
              <span className="text-border">|</span>
              <span>{product.category}</span>
              <span className="text-border">|</span>
              <span>{product.season}</span>
            </div>
            <h3 className="font-medium text-foreground leading-snug line-clamp-2 text-sm" data-testid="text-product-name">
              {product.name}
            </h3>
          </div>
          
          <Badge 
            variant="default" 
            className="shrink-0 bg-accent hover:bg-accent text-white font-bold text-xs px-2 py-1"
            data-testid="badge-discount"
          >
            -{maxDiscount}%
          </Badge>
        </div>

        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-muted-foreground text-sm line-through decoration-muted-foreground/50">
            {formatKRW(product.originalPrice)}
          </span>
          <span className="text-lg font-bold text-foreground" data-testid="text-sale-price">
            {formatKRW(displayPrice)}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {product.availableSizes.map((size) => {
            const status = getStockStatusForSize(size.quantity);
            const isSelected = filterSize === size.size;
            const hasStock = size.quantity > 0;
            
            return (
              <span
                key={size.size}
                className={`
                  text-xs px-2 py-1 rounded-md border transition-all
                  ${isSelected 
                    ? 'bg-primary text-primary-foreground border-primary ring-2 ring-primary/20' 
                    : status.style
                  }
                  ${!hasStock ? 'opacity-50' : ''}
                `}
                data-testid={`chip-size-${size.size}`}
                title={hasStock ? `${size.quantity}개 재고` : '품절'}
              >
                {size.size}
                {hasStock && size.quantity <= 2 && !isSelected && (
                  <span className="ml-0.5 text-[10px]">({size.quantity})</span>
                )}
              </span>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Package className="w-3.5 h-3.5" />
            <span>총 {totalQuantity}개 재고</span>
          </div>
          
          {isUrgent && totalQuantity > 0 && (
            <div className="flex items-center gap-1 text-accent font-bold animate-pulse" data-testid="text-urgency">
              <Flame className="w-3.5 h-3.5" />
              <span>
                {filterSize 
                  ? `내 사이즈 ${totalQuantity}개 남음`
                  : `재고 임박`
                }
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
