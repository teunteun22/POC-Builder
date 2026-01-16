import { Link, useLocation } from "wouter";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, navigate] = useLocation();

  const navItems = [
    { label: "신발", href: "/browse?category=신발" },
    { label: "의류", href: "/browse?category=의류" },
    { label: "가방", href: "/browse?category=가방" },
    { label: "액세서리", href: "/browse?category=액세서리" },
  ];

  const handleNavClick = (href: string) => {
    navigate(href);
    setMobileMenuOpen(false);
  };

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
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid={`nav-${item.label}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/browse")}
            className="p-2 hover:bg-secondary rounded-full transition-colors" 
            data-testid="button-search"
          >
            <Search className="w-5 h-5 text-foreground" />
          </button>
          <button 
            className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors" 
            data-testid="button-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border/40">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-left py-3 px-4 text-sm font-medium hover:bg-secondary rounded-lg transition-colors"
                data-testid={`mobile-nav-${item.label}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
