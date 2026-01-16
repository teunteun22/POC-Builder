import { Link, useLocation } from "wouter";
import { 
  Home, 
  Store, 
  Sparkles, 
  Upload, 
  Users, 
  Bell,
  ShoppingBag
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useFavorites } from "@/lib/favoritesContext";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { title: "홈", href: "/", icon: Home },
  { title: "아울렛", href: "/outlets", icon: Store },
  { title: "AI 추천", href: "/recommend", icon: Sparkles },
  { title: "재고 업데이트", href: "/inventory-update", icon: Upload },
  { title: "커뮤니티", href: "/community", icon: Users },
  { title: "쇼핑 알림", href: "/alerts", icon: Bell },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { favoriteCount } = useFavorites();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <Link href="/" className="flex items-center gap-2 group" data-testid="link-sidebar-home">
          <div className="w-8 h-8 bg-primary text-white flex items-center justify-center rounded-lg shadow-lg shadow-primary/20 group-hover:rotate-3 transition-transform">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Size<span className="text-accent">Hunter</span>
          </span>
        </Link>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.href || 
                  (item.href !== "/" && location.startsWith(item.href));
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      isActive={isActive}
                      data-testid={`nav-${item.title}`}
                    >
                      <Link href={item.href}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                        {item.href === "/alerts" && favoriteCount > 0 && (
                          <Badge variant="destructive" className="ml-auto text-xs">
                            {favoriteCount}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <p className="text-xs text-muted-foreground text-center">
          © 2024 SizeHunter POC
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
