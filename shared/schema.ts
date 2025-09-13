import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Real Estate Deal Schema
export const propertyTypeEnum = z.enum(["single-family", "multifamily", "condo", "townhouse"]);

export const unitSchema = z.object({
  id: z.string(),
  bedrooms: z.number().min(0).max(10),
  bathrooms: z.number().min(0).max(10),
  squareFeet: z.number().min(0).optional(),
  rent: z.number().min(0).optional(),
});

export const propertyDetailsSchema = z.object({
  address: z.string().min(1, "Address is required"),
  propertyType: propertyTypeEnum,
  units: z.array(unitSchema).min(1, "At least one unit is required"),
});

export type PropertyType = z.infer<typeof propertyTypeEnum>;
export type Unit = z.infer<typeof unitSchema>;
export type PropertyDetails = z.infer<typeof propertyDetailsSchema>;
