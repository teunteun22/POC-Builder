import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { FavoritesProvider } from "@/lib/favoritesContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Outlets from "@/pages/Outlets";
import OutletDetails from "@/pages/OutletDetails";
import Browse from "@/pages/Browse";
import Recommend from "@/pages/Recommend";
import InventoryUpdate from "@/pages/InventoryUpdate";
import Community from "@/pages/Community";
import ShoppingAlerts from "@/pages/ShoppingAlerts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/outlets" component={Outlets} />
      <Route path="/browse" component={Browse} />
      <Route path="/outlet/:id" component={OutletDetails} />
      <Route path="/recommend" component={Recommend} />
      <Route path="/inventory-update" component={InventoryUpdate} />
      <Route path="/community" component={Community} />
      <Route path="/alerts" component={ShoppingAlerts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const sidebarStyle = {
    "--sidebar-width": "14rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <FavoritesProvider>
          <SidebarProvider style={sidebarStyle as React.CSSProperties}>
            <div className="flex min-h-screen w-full">
              <AppSidebar />
              <main className="flex-1 overflow-auto">
                <div className="sticky top-0 z-40 flex items-center h-12 px-4 border-b bg-background/80 backdrop-blur-md md:hidden">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                </div>
                <Router />
              </main>
            </div>
          </SidebarProvider>
        </FavoritesProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
