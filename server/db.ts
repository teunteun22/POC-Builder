import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Minimal dummy DB setup to satisfy template imports if any
// We are using in-memory storage for this POC so this won't be used
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || "postgres://dummy:dummy@localhost:5432/dummy" 
});

// We export db but it might fail if connected, but we won't connect it for operations
export const db = drizzle(pool, { schema });
