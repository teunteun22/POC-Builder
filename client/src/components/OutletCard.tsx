import { Outlet } from "@shared/schema";
import { MapPin, ArrowRight, Store } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface OutletCardProps {
  outlet: Outlet;
}

export function OutletCard({ outlet }: OutletCardProps) {
  return (
    <Link href={`/outlet/${outlet.id}`} className="block group" data-testid={`card-outlet-${outlet.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="relative overflow-hidden rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-200 h-full flex flex-col"
      >
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Store className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-foreground leading-tight mb-1" data-testid="text-outlet-name">
                {outlet.name}
              </h3>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                <span className="text-sm">{outlet.location}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
            <span className="text-xs font-bold text-primary/70">재고 확인하기</span>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
