import { z } from "zod";

// Store Session Schema - tracks installed shops and their access tokens
export const storeSessionSchema = z.object({
  shop: z.string(),
  accessToken: z.string(),
  scope: z.string(),
  isActive: z.boolean().default(true),
  installedAt: z.date(),
});

export type StoreSession = z.infer<typeof storeSessionSchema>;
export type InsertStoreSession = Omit<StoreSession, 'installedAt'>;

// Product Upsell Schema - AI-generated upsell suggestions
export const upsellSuggestionSchema = z.object({
  id: z.string(),
  productId: z.string(),
  shop: z.string(),
  suggestions: z.array(z.string()),
  approvedText: z.string().optional(),
  status: z.enum(['pending', 'approved', 'regenerating']).default('pending'),
  generatedAt: z.date(),
  approvedAt: z.date().optional(),
});

export type UpsellSuggestion = z.infer<typeof upsellSuggestionSchema>;
export type InsertUpsellSuggestion = Omit<UpsellSuggestion, 'id' | 'generatedAt'>;

// Billing Schema - tracks subscription plans
export const billingSchema = z.object({
  shop: z.string(),
  plan: z.enum(['free', 'pro']).default('free'),
  generationsUsed: z.number().default(0),
  generationsLimit: z.number().default(20),
  billingCycleStart: z.date(),
  chargeId: z.string().optional(),
  isActive: z.boolean().default(true),
});

export type Billing = z.infer<typeof billingSchema>;
export type InsertBilling = Omit<Billing, 'billingCycleStart'>;

// Shopify Product Schema (from Shopify API)
export const shopifyProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  vendor: z.string().optional(),
  product_type: z.string().optional(),
  tags: z.array(z.string()).optional(),
  handle: z.string(),
  images: z.array(z.object({
    src: z.string(),
  })).optional(),
  variants: z.array(z.object({
    id: z.string(),
    price: z.string(),
    sku: z.string().optional(),
  })).optional(),
});

export type ShopifyProduct = z.infer<typeof shopifyProductSchema>;

// AI Generation Request Schema
export const generateUpsellRequestSchema = z.object({
  productId: z.string(),
  shop: z.string(),
  forceRegenerate: z.boolean().optional().default(false),
});

export type GenerateUpsellRequest = z.infer<typeof generateUpsellRequestSchema>;

// Approve Upsell Request Schema
export const approveUpsellRequestSchema = z.object({
  productId: z.string(),
  shop: z.string(),
  selectedText: z.string(),
});

export type ApproveUpsellRequest = z.infer<typeof approveUpsellRequestSchema>;

// Webhook Payload Schemas
export const productWebhookSchema = z.object({
  id: z.number(),
  title: z.string(),
  body_html: z.string().optional(),
  vendor: z.string().optional(),
  product_type: z.string().optional(),
  handle: z.string(),
  admin_graphql_api_id: z.string(),
});

export type ProductWebhook = z.infer<typeof productWebhookSchema>;

export const appUninstalledWebhookSchema = z.object({
  id: z.number(),
  name: z.string(),
  domain: z.string(),
});

export type AppUninstalledWebhook = z.infer<typeof appUninstalledWebhookSchema>;
