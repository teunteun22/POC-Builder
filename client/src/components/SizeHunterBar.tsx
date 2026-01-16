import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { X, Target, Crosshair } from "lucide-react";

interface SizeHunterBarProps {
  selectedSize: string | undefined;
  onSelectSize: (size: string | undefined) => void;
  availableSizes?: string[];
}

const COMMON_SIZES = ["XS", "S", "M", "L", "XL", "230", "240", "250", "260", "270", "280", "ONE"];

export function SizeHunterBar({ selectedSize, onSelectSize, availableSizes = COMMON_SIZES }: SizeHunterBarProps) {
  return (
    <div className="sticky top-[60px] md:top-20 z-40 py-4 bg-accent/5 backdrop-blur-xl border-b border-accent/20 mb-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 pr-4 border-r border-accent/30">
            <Crosshair className="w-5 h-5 text-accent" />
            <div className="hidden md:block">
              <h3 className="font-bold text-sm text-accent leading-tight">내 사이즈</h3>
              <p className="text-[10px] text-muted-foreground">사이즈 사냥꾼</p>
            </div>
          </div>

          <div className="flex-1 overflow-x-auto hide-scrollbar flex items-center gap-2 pb-1 md:pb-0">
            <button
              onClick={() => onSelectSize(undefined)}
              className={cn(
                "flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 border",
                !selectedSize
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-white text-muted-foreground border-border hover:border-primary/50"
              )}
              data-testid="button-all-sizes"
            >
              전체
            </button>

            {availableSizes.map((size) => (
              <button
                key={size}
                onClick={() => onSelectSize(selectedSize === size ? undefined : size)}
                className={cn(
                  "flex-shrink-0 min-w-[3rem] px-3 py-2 rounded-full text-sm font-bold transition-all duration-200 border relative overflow-hidden",
                  selectedSize === size
                    ? "bg-accent text-white border-accent shadow-lg shadow-accent/25 ring-2 ring-accent/20 ring-offset-2"
                    : "bg-white text-foreground border-border hover:border-primary hover:text-primary"
                )}
                data-testid={`button-size-${size}`}
              >
                {size}
                {selectedSize === size && (
                   <motion.div
                     layoutId="activeSize"
                     className="absolute inset-0 bg-white/10"
                   />
                )}
              </button>
            ))}
          </div>
          
          {selectedSize && (
            <button 
              onClick={() => onSelectSize(undefined)}
              className="hidden md:flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-destructive transition-colors pl-4 border-l border-border"
              data-testid="button-clear-size"
            >
              <X className="w-3 h-3" />
              초기화
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
