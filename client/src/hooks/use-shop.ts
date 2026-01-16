import { useQuery } from "@tanstack/react-query";
import { ProductFilters, OutletProduct } from "@shared/schema";
import { inventoryStorage } from "@/lib/localStorage";
import { queryClient } from "@/lib/queryClient";
import {
  getOutlets,
  getOutlet,
  getOutletProducts as getStaticOutletProducts,
  getAllProducts as getStaticAllProducts,
  BRANDS,
  CATEGORIES,
  ExtendedOutlet,
} from "@/data/staticData";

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
    queryKey: ['outlets'],
    queryFn: async () => {
      return getOutlets();
    },
  });
}

export function useOutlet(id: string) {
  return useQuery({
    queryKey: ['outlet', id],
    queryFn: async () => {
      return getOutlet(id) || null;
    },
    enabled: !!id,
  });
}

export function useOutletProducts(outletId: string, filters: ProductFilters) {
  return useQuery({
    queryKey: ['outletProducts', outletId, filters],
    queryFn: async () => {
      const products = getStaticOutletProducts(outletId, filters);
      return applyInventoryOverrides(products, outletId);
    },
    enabled: !!outletId,
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      return BRANDS;
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      return CATEGORIES;
    },
  });
}

export function useAllProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ['allProducts', filters],
    queryFn: async () => {
      const products = getStaticAllProducts(filters);
      return applyInventoryOverrides(products);
    },
  });
}

export function invalidateProductQueries() {
  queryClient.invalidateQueries({ queryKey: ['outletProducts'] });
  queryClient.invalidateQueries({ queryKey: ['allProducts'] });
}
