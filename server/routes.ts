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

  // All Products (Browse)
  app.get(api.products.list.path, async (req, res) => {
    try {
      const filters = {
        size: req.query.size as string | undefined,
        brand: req.query.brand as string | undefined,
        minDiscount: req.query.minDiscount ? Number(req.query.minDiscount) : undefined,
        category: req.query.category as string | undefined,
      };
      const products = await storage.getAllProducts(filters);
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

  // Categories
  app.get(api.products.categories.path, async (req, res) => {
    const categories = await storage.getAllCategories();
    res.json(categories);
  });

  // Recommendations
  app.get(api.recommendations.list.path, async (req, res) => {
    try {
      const size = req.query.size as string | undefined;
      // Support multiple brands as comma-separated string
      const brandsParam = req.query.brands as string | undefined;
      const brands = brandsParam ? brandsParam.split(',').filter(b => b.trim()) : undefined;
      const weightMode = (req.query.weightMode as 'discount' | 'stock' | 'balanced') || 'balanced';
      const recommendations = await storage.getOutletRecommendations(size, brands, weightMode);
      res.json(recommendations);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
