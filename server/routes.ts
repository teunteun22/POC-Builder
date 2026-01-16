import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Outlets
  app.get(api.outlets.list.path, async (req, res) => {
    const outlets = await storage.getOutlets();
    res.json(outlets);
  });

  app.get(api.outlets.get.path, async (req, res) => {
    const outlet = await storage.getOutlet(req.params.id);
    if (!outlet) {
      return res.status(404).json({ message: "Outlet not found" });
    }
    res.json(outlet);
  });

  // Products
  app.get(api.outlets.products.path, async (req, res) => {
    try {
      // Coerce query params to correct types
      const filters = {
        size: req.query.size as string | undefined,
        brand: req.query.brand as string | undefined,
        minDiscount: req.query.minDiscount ? Number(req.query.minDiscount) : undefined,
        category: req.query.category as string | undefined,
      };

      const products = await storage.getOutletProducts(req.params.id, filters);
      res.json(products);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Brands
  app.get(api.products.brands.path, async (req, res) => {
    const brands = await storage.getAllBrands();
    res.json(brands);
  });

  return httpServer;
}
