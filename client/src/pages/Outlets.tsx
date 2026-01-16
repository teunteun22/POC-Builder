import { useOutlets } from "@/hooks/use-shop";
import { OutletCard } from "@/components/OutletCard";
import { Loader2, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Outlets() {
  const { data: outlets, isLoading, error } = useOutlets();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold mb-2">아울렛 매장</h1>
              <p className="text-muted-foreground">경기도 프리미엄 아울렛 재고를 확인하세요</p>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-accent bg-accent/10 px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4" />
              {outlets?.length || 0}개 매장 운영중
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-accent animate-spin mb-4" />
              <p className="text-muted-foreground font-medium">매장 정보를 불러오는 중...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive font-medium mb-2">매장 정보를 불러올 수 없습니다.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="text-sm underline hover:text-primary"
                data-testid="button-retry"
              >
                다시 시도
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outlets?.map((outlet, index) => (
                <motion.div
                  key={outlet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <OutletCard outlet={outlet} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
