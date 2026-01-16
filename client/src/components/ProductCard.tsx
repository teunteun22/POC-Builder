import { OutletProduct } from "@shared/schema";
import { motion } from "framer-motion";
import { Tag, AlertCircle } from "lucide-react";

interface ProductCardProps {
  product: OutletProduct;
  filterSize?: string;
}

function formatKRW(price: number): string {
  return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

export function ProductCard({ product, filterSize }: ProductCardProps) {
  // If a filter size is active, only show availability for that size
  // Otherwise show total availability or highlight scarcity across all sizes
  
  const relevantSizes = filterSize 
    ? product.availableSizes.filter(s => s.size === filterSize)
    : product.availableSizes;

  const totalQuantity = relevantSizes.reduce((acc, curr) => acc + curr.quantity, 0);
  const isScarce = totalQuantity > 0 && totalQuantity < 4;
  
  // Calculate display price (lowest available)
  const displayPrice = Math.min(...relevantSizes.map(s => s.salePrice));
  const maxDiscount = Math.max(...relevantSizes.map(s => s.discountRate));

  // Find scarce sizes for specific warnings
  const scarceSizes = relevantSizes.filter(s => s.quantity > 0 && s.quantity <= 2);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative bg-white rounded-xl overflow-hidden border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
      data-testid={`card-product-${product.id}`}
    >
      {/* Discount Badge */}
      <div className="absolute top-3 left-3 z-10">
        <div className="bg-accent text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
          <Tag className="w-3 h-3" />
          {maxDiscount}% 할인
        </div>
      </div>

      {/* Image Area */}
      <div className="aspect-[4/5] bg-secondary overflow-hidden relative">
        {product.images?.[0] ? (
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground/20 font-display text-4xl">
            {product.brand[0]}
          </div>
        )}
        
        {/* Overlay for quick sizes on desktop */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-white/90 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
          <div className="flex flex-wrap gap-1 justify-center">
            {product.availableSizes.map(size => (
              <span 
                key={size.size} 
                className={`text-[10px] px-1.5 py-0.5 rounded border ${
                  size.quantity === 0 
                    ? 'border-muted text-muted-foreground line-through'
                    : size.quantity <= 2 
                      ? 'border-accent text-accent font-bold' 
                      : 'border-border text-foreground'
                }`}
              >
                {size.size}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{product.brand}</div>
        <h3 className="font-medium text-foreground leading-tight mb-2 line-clamp-2 h-10">{product.name}</h3>
        
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-accent">{formatKRW(displayPrice)}</span>
          <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">{formatKRW(product.originalPrice)}</span>
        </div>

        {/* Available Sizes (Always visible on mobile/card) */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.availableSizes.slice(0, 5).map((size) => (
            <span
              key={size.size}
              className={`
                text-xs font-medium px-2 py-1 rounded-md transition-colors
                ${filterSize === size.size 
                  ? 'bg-accent text-white ring-1 ring-accent' 
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }
                ${size.quantity === 0 ? 'line-through opacity-50' : ''}
                ${size.quantity > 0 && size.quantity <= 2 && filterSize !== size.size ? 'text-accent font-bold' : ''}
              `}
              data-testid={`badge-size-${size.size}`}
            >
              {size.size}
            </span>
          ))}
          {product.availableSizes.length > 5 && (
            <span className="text-xs font-medium px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
              +{product.availableSizes.length - 5}
            </span>
          )}
        </div>

        {/* Scarcity Indicator */}
        {isScarce && scarceSizes.length > 0 && (
          <div className="flex items-center gap-1.5 text-accent text-xs font-bold" data-testid="text-scarcity">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>
              {filterSize 
                ? `${filterSize} 사이즈 ${totalQuantity}개 남음!`
                : `${scarceSizes[0].size} 사이즈 ${scarceSizes[0].quantity}개 남음!`
              }
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
