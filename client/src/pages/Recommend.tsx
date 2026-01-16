import { OutletRecommender } from "@/components/OutletRecommender";
import { motion } from "framer-motion";

export default function Recommend() {
  return (
    <div className="min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 max-w-5xl mx-auto"
      >
        <h1 className="text-3xl font-display font-bold mb-2">AI 추천</h1>
        <p className="text-muted-foreground mb-6">
          사이즈와 브랜드를 선택하면 가장 좋은 아울렛을 추천해 드려요
        </p>
      </motion.div>
      
      <OutletRecommender />
    </div>
  );
}
