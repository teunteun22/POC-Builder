import { Outlet } from "@shared/schema";
import { MapPin, ArrowRight } from "lucide-react";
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
        className="relative overflow-hidden rounded-2xl bg-white shadow-sm border border-border/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col"
      >
        <div className="aspect-[16/9] w-full overflow-hidden bg-muted relative">
          {outlet.image ? (
            <img
              src={outlet.image}
              alt={outlet.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <span className="text-4xl font-display text-muted-foreground opacity-20">{outlet.name[0]}</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-2xl font-bold font-display tracking-wide">{outlet.name}</h3>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow justify-between">
          <div className="flex items-start gap-2 text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-accent" />
            <span className="text-sm font-medium leading-relaxed">{outlet.location}</span>
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
            <span className="text-xs font-bold uppercase tracking-wider text-primary/60">재고 확인하기</span>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
