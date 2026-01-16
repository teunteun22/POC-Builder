import { z } from "zod";
import { outletSchema, outletProductSchema, productFilterSchema, outletRecommendationSchema } from "./schema";

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  outlets: {
    list: {
      method: "GET" as const,
      path: "/api/outlets",
      responses: {
        200: z.array(outletSchema),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/outlets/:id",
      responses: {
        200: outletSchema,
        404: errorSchemas.notFound,
      },
    },
    products: {
      method: "GET" as const,
      path: "/api/outlets/:id/products",
      input: productFilterSchema,
      responses: {
        200: z.array(outletProductSchema),
        404: errorSchemas.notFound,
      },
    },
  },
  products: {
    list: {
      method: "GET" as const,
      path: "/api/products",
      input: productFilterSchema,
      responses: {
        200: z.array(outletProductSchema),
      },
    },
    brands: {
      method: "GET" as const,
      path: "/api/brands",
      responses: {
        200: z.array(z.string()),
      },
    },
    categories: {
      method: "GET" as const,
      path: "/api/categories",
      responses: {
        200: z.array(z.string()),
      },
    },
  },
  recommendations: {
    list: {
      method: "GET" as const,
      path: "/api/recommendations",
      input: z.object({
        size: z.string().optional(),
        brand: z.string().optional(),
      }),
      responses: {
        200: z.array(outletRecommendationSchema),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type OutletListResponse = z.infer<typeof api.outlets.list.responses[200]>;
export type OutletProductListResponse = z.infer<typeof api.outlets.products.responses[200]>;
