import { type User, type InsertUser, type Deal, type InsertDeal, type UpdateDeal } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Deal CRUD operations
  listDeals(): Promise<Deal[]>;
  getDeal(id: string): Promise<Deal | undefined>;
  createDeal(insertDeal: InsertDeal): Promise<Deal>;
  updateDeal(id: string, updateDeal: UpdateDeal): Promise<Deal | undefined>;
  deleteDeal(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private deals: Map<string, Deal>;

  constructor() {
    this.users = new Map();
    this.deals = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Deal CRUD operations
  async listDeals(): Promise<Deal[]> {
    return Array.from(this.deals.values()).sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async getDeal(id: string): Promise<Deal | undefined> {
    return this.deals.get(id);
  }

  async createDeal(insertDeal: InsertDeal): Promise<Deal> {
    const id = randomUUID();
    const now = new Date().toISOString();
    
    // Auto-generate title from address if not provided
    const title = insertDeal.title || insertDeal.data.propertyDetails.address || "Untitled Property";
    
    const deal: Deal = {
      id,
      title,
      data: insertDeal.data,
      createdAt: now,
      updatedAt: now,
    };
    
    this.deals.set(id, deal);
    return deal;
  }

  async updateDeal(id: string, updateDeal: UpdateDeal): Promise<Deal | undefined> {
    const existingDeal = this.deals.get(id);
    if (!existingDeal) {
      return undefined;
    }

    const updatedDeal: Deal = {
      ...existingDeal,
      ...updateDeal,
      id, // Ensure ID cannot be changed
      updatedAt: new Date().toISOString(),
    };
    
    this.deals.set(id, updatedDeal);
    return updatedDeal;
  }

  async deleteDeal(id: string): Promise<boolean> {
    return this.deals.delete(id);
  }
}

export const storage = new MemStorage();
