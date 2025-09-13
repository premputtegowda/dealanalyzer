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

export const financingSchema = z.object({
  purchasePrice: z.number().min(0, "Purchase price must be positive"),
  downPaymentType: z.enum(["amount", "percentage"]),
  downPaymentAmount: z.number().min(0),
  downPaymentPercentage: z.number().min(0).max(100),
  loanAmount: z.number().min(0),
  interestRate: z.number().min(0).max(50),
  loanTermYears: z.number().min(1).max(50),
  monthlyPayment: z.number().min(0),
  pmiRate: z.number().min(0).max(10).optional(),
  closingCosts: z.number().min(0).optional(),
  propertyTaxes: z.number().min(0).optional(),
  insurance: z.number().min(0).optional(),
});

export const costItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Description is required"),
  amount: z.number().min(0, "Amount must be positive"),
});

export const developmentCostsSchema = z.object({
  hardCosts: z.array(costItemSchema),
  softCosts: z.array(costItemSchema),
  totalHardCosts: z.number().min(0),
  totalSoftCosts: z.number().min(0),
  totalDevelopmentCosts: z.number().min(0),
});

export const realEstateDealSchema = z.object({
  propertyDetails: propertyDetailsSchema,
  financing: financingSchema,
  developmentCosts: developmentCostsSchema,
});

export type PropertyType = z.infer<typeof propertyTypeEnum>;
export type Unit = z.infer<typeof unitSchema>;
export type PropertyDetails = z.infer<typeof propertyDetailsSchema>;
export type Financing = z.infer<typeof financingSchema>;
export type CostItem = z.infer<typeof costItemSchema>;
export type DevelopmentCosts = z.infer<typeof developmentCostsSchema>;
export type RealEstateDeal = z.infer<typeof realEstateDealSchema>;

// Deal Management Schema
export const dealSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  data: realEstateDealSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertDealSchema = dealSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
}).extend({
  title: z.string().optional(), // Optional - can be auto-generated from address
});

export const updateDealSchema = dealSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
}).partial();

export type Deal = z.infer<typeof dealSchema>;
export type InsertDeal = z.infer<typeof insertDealSchema>;
export type UpdateDeal = z.infer<typeof updateDealSchema>;
