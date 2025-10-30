import {
  type StoreSession,
  type InsertStoreSession,
  type UpsellSuggestion,
  type InsertUpsellSuggestion,
  type Billing,
  type InsertBilling,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Store Sessions
  getStoreSession(shop: string): Promise<StoreSession | undefined>;
  createStoreSession(session: InsertStoreSession): Promise<StoreSession>;
  updateStoreSession(shop: string, updates: Partial<StoreSession>): Promise<StoreSession | undefined>;
  deleteStoreSession(shop: string): Promise<void>;
  
  // Upsell Suggestions
  getUpsellSuggestion(productId: string, shop: string): Promise<UpsellSuggestion | undefined>;
  createUpsellSuggestion(suggestion: InsertUpsellSuggestion): Promise<UpsellSuggestion>;
  updateUpsellSuggestion(productId: string, shop: string, updates: Partial<UpsellSuggestion>): Promise<UpsellSuggestion | undefined>;
  deleteUpsellSuggestionsByShop(shop: string): Promise<void>;
  
  // Billing
  getBilling(shop: string): Promise<Billing | undefined>;
  createBilling(billing: InsertBilling): Promise<Billing>;
  updateBilling(shop: string, updates: Partial<Billing>): Promise<Billing | undefined>;
  deleteBilling(shop: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private storeSessions: Map<string, StoreSession>;
  private upsellSuggestions: Map<string, UpsellSuggestion>;
  private billing: Map<string, Billing>;

  constructor() {
    this.storeSessions = new Map();
    this.upsellSuggestions = new Map();
    this.billing = new Map();
  }

  // Store Sessions
  async getStoreSession(shop: string): Promise<StoreSession | undefined> {
    return this.storeSessions.get(shop);
  }

  async createStoreSession(insertSession: InsertStoreSession): Promise<StoreSession> {
    const session: StoreSession = {
      ...insertSession,
      installedAt: new Date(),
    };
    this.storeSessions.set(session.shop, session);
    return session;
  }

  async updateStoreSession(shop: string, updates: Partial<StoreSession>): Promise<StoreSession | undefined> {
    const existing = this.storeSessions.get(shop);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.storeSessions.set(shop, updated);
    return updated;
  }

  async deleteStoreSession(shop: string): Promise<void> {
    this.storeSessions.delete(shop);
  }

  // Upsell Suggestions
  async getUpsellSuggestion(productId: string, shop: string): Promise<UpsellSuggestion | undefined> {
    const key = `${shop}:${productId}`;
    return this.upsellSuggestions.get(key);
  }

  async createUpsellSuggestion(insertSuggestion: InsertUpsellSuggestion): Promise<UpsellSuggestion> {
    const suggestion: UpsellSuggestion = {
      ...insertSuggestion,
      id: randomUUID(),
      generatedAt: new Date(),
    };
    const key = `${suggestion.shop}:${suggestion.productId}`;
    this.upsellSuggestions.set(key, suggestion);
    return suggestion;
  }

  async updateUpsellSuggestion(productId: string, shop: string, updates: Partial<UpsellSuggestion>): Promise<UpsellSuggestion | undefined> {
    const key = `${shop}:${productId}`;
    const existing = this.upsellSuggestions.get(key);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.upsellSuggestions.set(key, updated);
    return updated;
  }

  async deleteUpsellSuggestionsByShop(shop: string): Promise<void> {
    const keysToDelete: string[] = [];
    for (const [key, suggestion] of this.upsellSuggestions.entries()) {
      if (suggestion.shop === shop) {
        keysToDelete.push(key);
      }
    }
    keysToDelete.forEach(key => this.upsellSuggestions.delete(key));
  }

  // Billing
  async getBilling(shop: string): Promise<Billing | undefined> {
    return this.billing.get(shop);
  }

  async createBilling(insertBilling: InsertBilling): Promise<Billing> {
    const billing: Billing = {
      ...insertBilling,
      billingCycleStart: new Date(),
    };
    this.billing.set(billing.shop, billing);
    return billing;
  }

  async updateBilling(shop: string, updates: Partial<Billing>): Promise<Billing | undefined> {
    const existing = this.billing.get(shop);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.billing.set(shop, updated);
    return updated;
  }

  async deleteBilling(shop: string): Promise<void> {
    this.billing.delete(shop);
  }
}

export const storage = new MemStorage();
