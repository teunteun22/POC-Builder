import { Header } from "@/components/Header";
import { OutletCard } from "@/components/OutletCard";
import { useOutlets } from "@/hooks/use-shop";
import { Loader2, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: outlets, isLoading, error } = useOutlets();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-secondary overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent skew-x-12" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-primary tracking-tight">
                Hunt for your <span className="text-accent italic">size</span>,<br />
                find your <span className="text-accent italic">style</span>.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                Discover exclusive outlet inventory in real-time. Stop guessing what's in stock. 
                Select a location to start hunting.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Outlet Grid */}
        <section className="py-20 container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Select a Location</h2>
              <p className="text-muted-foreground">Browse inventory at our premium outlets</p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm font-bold text-accent bg-accent/10 px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4" />
              {outlets?.length || 0} Locations Active
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-accent animate-spin mb-4" />
              <p className="text-muted-foreground font-medium">Locating outlets...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive font-medium mb-2">Unable to load outlets.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="text-sm underline hover:text-primary"
              >
                Try again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {outlets?.map((outlet, index) => (
                <motion.div
                  key={outlet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <OutletCard outlet={outlet} />
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="font-display font-bold text-2xl mb-2">Size<span className="text-accent">Hunter</span></h3>
              <p className="text-primary-foreground/60 text-sm">© 2024 SizeHunter POC. All rights reserved.</p>
            </div>
            <div className="flex gap-8 text-sm font-medium text-primary-foreground/80">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
