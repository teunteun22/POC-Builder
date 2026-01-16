import { Link } from "wouter";
import { ShoppingBag, Search, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group" data-testid="link-home">
          <div className="w-8 h-8 bg-primary text-white flex items-center justify-center rounded-lg shadow-lg shadow-primary/20 group-hover:rotate-3 transition-transform">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Size<span className="text-accent">Hunter</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">신상품</a>
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">브랜드</a>
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">남성</a>
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">여성</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-secondary rounded-full transition-colors" data-testid="button-search">
            <Search className="w-5 h-5 text-foreground" />
          </button>
          <button className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors" data-testid="button-menu">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
