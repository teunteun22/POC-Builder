import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { ProductFilters, OutletProduct } from "@shared/schema";
import { inventoryStorage } from "@/lib/localStorage";
import { queryClient } from "@/lib/queryClient";

function applyInventoryOverrides(products: OutletProduct[], outletId?: string): OutletProduct[] {
  const overrides = inventoryStorage.get();
  
  return products.map(product => {
    const productOverrides = outletId 
      ? overrides[outletId]?.[product.id] 
      : Object.values(overrides).reduce((acc, outlet) => {
          if (outlet[product.id]) {
            return { ...acc, ...outlet[product.id] };
          }
          return acc;
        }, {} as Record<string, { quantity: number; updatedAt: string }>);

    if (!productOverrides || Object.keys(productOverrides).length === 0) {
      return product;
    }

    const updatedSizes = product.availableSizes.map((sizeStock) => {
      const override = productOverrides[sizeStock.size];
      if (override) {
        return {
          ...sizeStock,
          quantity: override.quantity,
        };
      }
      return sizeStock;
    });

    return {
      ...product,
      availableSizes: updatedSizes,
    };
  });
}

export function useOutlets() {
  return useQuery({
    queryKey: [api.outlets.list.path],
    queryFn: async () => {
      const res = await fetch(api.outlets.list.path);
      if (!res.ok) throw new Error("Failed to fetch outlets");
      const data = await res.json();
      return api.outlets.list.responses[200].parse(data);
    },
  });
}

export function useOutlet(id: string) {
  return useQuery({
    queryKey: [api.outlets.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.outlets.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch outlet");
      const data = await res.json();
      return api.outlets.get.responses[200].parse(data);
    },
    enabled: !!id,
  });
}

export function useOutletProducts(outletId: string, filters: ProductFilters) {
  return useQuery({
    queryKey: [api.outlets.products.path, outletId, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.size) params.append("size", filters.size);
      if (filters.brand) params.append("brand", filters.brand);
      if (filters.category) params.append("category", filters.category);
      if (filters.minDiscount) params.append("minDiscount", filters.minDiscount.toString());

      const basePath = buildUrl(api.outlets.products.path, { id: outletId });
      const url = `${basePath}?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      const products = api.outlets.products.responses[200].parse(data) as OutletProduct[];
      return applyInventoryOverrides(products, outletId);
    },
    enabled: !!outletId,
  });
}

export function useBrands() {
  return useQuery({
    queryKey: [api.products.brands.path],
    queryFn: async () => {
      const res = await fetch(api.products.brands.path);
      if (!res.ok) throw new Error("Failed to fetch brands");
      const data = await res.json();
      return api.products.brands.responses[200].parse(data);
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [api.products.categories.path],
    queryFn: async () => {
      const res = await fetch(api.products.categories.path);
      if (!res.ok) throw new Error("Failed to fetch categories");
      const data = await res.json();
      return api.products.categories.responses[200].parse(data);
    },
  });
}

export function useAllProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: [api.products.list.path, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.size) params.append("size", filters.size);
      if (filters.brand) params.append("brand", filters.brand);
      if (filters.category) params.append("category", filters.category);
      if (filters.minDiscount) params.append("minDiscount", filters.minDiscount.toString());

      const url = `${api.products.list.path}?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      const products = api.products.list.responses[200].parse(data) as OutletProduct[];
      return applyInventoryOverrides(products);
    },
  });
}

export function invalidateProductQueries() {
  queryClient.invalidateQueries({ queryKey: [api.outlets.products.path] });
  queryClient.invalidateQueries({ queryKey: [api.products.list.path] });
}
