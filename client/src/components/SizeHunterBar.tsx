import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface SizeHunterBarProps {
  selectedSize: string | undefined;
  onSelectSize: (size: string | undefined) => void;
  availableSizes?: string[]; // Optional: populate dynamically based on available inventory
}

// Common size run for demo purposes
const COMMON_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "36", "38", "40", "42", "44"];

export function SizeHunterBar({ selectedSize, onSelectSize, availableSizes = COMMON_SIZES }: SizeHunterBarProps) {
  return (
    <div className="sticky top-[60px] md:top-20 z-40 py-4 bg-background/80 backdrop-blur-xl border-b border-border/40 mb-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="hidden md:block pr-4 border-r border-border">
            <h3 className="font-display font-bold text-lg leading-none">Size<br/><span className="text-accent">Hunter</span></h3>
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
            >
              All Sizes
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
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
