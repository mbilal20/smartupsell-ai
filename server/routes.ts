import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  generateAuthUrl,
  getAccessToken,
  createShopifyClient,
  registerWebhook,
  getProduct,
  getRelatedProducts,
  setProductMetafield,
  verifyWebhook,
  deleteAllWebhooks,
  getShopInfo,
} from "./utils/shopify-api";
import { generateUpsellSuggestions, isAIAvailable } from "./utils/openai";
import { SHOPIFY_CONFIG, getHostUrl, isValidShopDomain, normalizeShopDomain } from "./config/shopify";
import { generateStateNonce, verifyStateNonce, verifyOAuthHmac } from "./utils/oauth-security";
import {
  generateUpsellRequestSchema,
  approveUpsellRequestSchema,
  productWebhookSchema,
  appUninstalledWebhookSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      ai_available: isAIAvailable(),
      shopify_configured: Boolean(SHOPIFY_CONFIG.apiKey && SHOPIFY_CONFIG.apiSecret),
    });
  });

  // OAuth Installation Flow - Step 1: Redirect to Shopify
  app.get("/api/auth", (req, res) => {
    const { shop } = req.query;

    if (!shop || typeof shop !== "string") {
      return res.status(400).json({ error: "Missing shop parameter" });
    }

    const normalizedShop = normalizeShopDomain(shop);

    if (!isValidShopDomain(normalizedShop)) {
      return res.status(400).json({ error: "Invalid shop domain" });
    }

    // Generate secure state nonce for CSRF protection
    const state = generateStateNonce(normalizedShop);
    
    const redirectUri = `${getHostUrl()}${SHOPIFY_CONFIG.authCallbackPath}`;
    const authUrl = generateAuthUrl(
      normalizedShop,
      SHOPIFY_CONFIG.apiKey,
      SHOPIFY_CONFIG.scopes,
      redirectUri,
      state
    );

    res.redirect(authUrl);
  });

  // OAuth Installation Flow - Step 2: Handle Callback
  app.get("/api/auth/callback", async (req, res) => {
    const { code, shop, state, hmac } = req.query;

    if (!code || !shop || !state || typeof code !== "string" || typeof shop !== "string" || typeof state !== "string") {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    const normalizedShop = normalizeShopDomain(shop);

    // Security Check 1: Verify state nonce (CSRF protection)
    if (!verifyStateNonce(state, normalizedShop)) {
      console.error("OAuth callback: Invalid state nonce");
      return res.status(403).json({ error: "Invalid state parameter" });
    }

    // Security Check 2: Verify Shopify HMAC signature
    if (!verifyOAuthHmac(req.query as Record<string, any>, SHOPIFY_CONFIG.apiSecret)) {
      console.error("OAuth callback: Invalid HMAC signature");
      return res.status(403).json({ error: "Invalid HMAC signature" });
    }

    try {
      // Exchange code for access token
      const accessToken = await getAccessToken(
        normalizedShop,
        SHOPIFY_CONFIG.apiKey,
        SHOPIFY_CONFIG.apiSecret,
        code
      );

      // Save store session
      await storage.createStoreSession({
        shop: normalizedShop,
        accessToken,
        scope: SHOPIFY_CONFIG.scopes,
        isActive: true,
      });

      // Create billing record (free plan by default)
      await storage.createBilling({
        shop: normalizedShop,
        plan: "free",
        generationsUsed: 0,
        generationsLimit: SHOPIFY_CONFIG.billing.free.generationsLimit,
        isActive: true,
      });

      // Register webhooks
      const client = createShopifyClient(normalizedShop, accessToken);
      const hostUrl = getHostUrl();

      await Promise.all([
        registerWebhook(client, "products/create", `${hostUrl}${SHOPIFY_CONFIG.webhooks.productsCreate}`),
        registerWebhook(client, "products/update", `${hostUrl}${SHOPIFY_CONFIG.webhooks.productsUpdate}`),
        registerWebhook(client, "app/uninstalled", `${hostUrl}${SHOPIFY_CONFIG.webhooks.appUninstalled}`),
      ]);

      // Redirect to Shopify admin
      res.redirect(`https://${normalizedShop}/admin/apps`);
    } catch (error) {
      console.error("OAuth callback error:", error);
      res.status(500).json({ error: "Installation failed" });
    }
  });

  // Webhook: Product Created
  app.post("/api/webhooks/products/create", async (req, res) => {
    const hmac = req.get("X-Shopify-Hmac-SHA256");
    const shop = req.get("X-Shopify-Shop-Domain");
    const rawBody = JSON.stringify(req.body);

    if (!hmac || !shop || !verifyWebhook(rawBody, hmac, SHOPIFY_CONFIG.apiSecret)) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const productData = productWebhookSchema.parse(req.body);
      
      // Queue AI generation in background (don't block webhook response)
      setImmediate(async () => {
        try {
          await generateUpsellForProduct(shop, productData.id.toString());
        } catch (error) {
          console.error(`Failed to generate upsell for product ${productData.id}:`, error);
        }
      });

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Product create webhook error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // Webhook: Product Updated
  app.post("/api/webhooks/products/update", async (req, res) => {
    const hmac = req.get("X-Shopify-Hmac-SHA256");
    const shop = req.get("X-Shopify-Shop-Domain");
    const rawBody = JSON.stringify(req.body);

    if (!hmac || !shop || !verifyWebhook(rawBody, hmac, SHOPIFY_CONFIG.apiSecret)) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const productData = productWebhookSchema.parse(req.body);
      
      // Check if upsell already exists
      const existing = await storage.getUpsellSuggestion(productData.id.toString(), shop);
      
      // Only regenerate if approved (to refresh with updated product data)
      if (existing && existing.status === "approved") {
        setImmediate(async () => {
          try {
            await generateUpsellForProduct(shop, productData.id.toString(), true);
          } catch (error) {
            console.error(`Failed to regenerate upsell for product ${productData.id}:`, error);
          }
        });
      }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Product update webhook error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // Webhook: App Uninstalled
  app.post("/api/webhooks/app/uninstalled", async (req, res) => {
    const hmac = req.get("X-Shopify-Hmac-SHA256");
    const shop = req.get("X-Shopify-Shop-Domain");
    const rawBody = JSON.stringify(req.body);

    if (!hmac || !shop || !verifyWebhook(rawBody, hmac, SHOPIFY_CONFIG.apiSecret)) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      appUninstalledWebhookSchema.parse(req.body);

      // Clean up all data for this shop
      await Promise.all([
        storage.deleteStoreSession(shop),
        storage.deleteUpsellSuggestionsByShop(shop),
        storage.deleteBilling(shop),
      ]);

      console.log(`App uninstalled for shop: ${shop}`);
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("App uninstall webhook error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // API: Generate upsell suggestions
  app.post("/api/upsells/generate", async (req, res) => {
    try {
      const data = generateUpsellRequestSchema.parse(req.body);
      const { productId, shop, forceRegenerate } = data;

      // Check if already exists and not forcing regenerate
      if (!forceRegenerate) {
        const existing = await storage.getUpsellSuggestion(productId, shop);
        if (existing) {
          return res.json(existing);
        }
      }

      // Check billing limits
      const billing = await storage.getBilling(shop);
      if (!billing) {
        return res.status(403).json({ error: "Billing record not found" });
      }

      if (billing.generationsUsed >= billing.generationsLimit) {
        return res.status(403).json({
          error: "Generation limit reached",
          message: "Upgrade to Pro for unlimited generations",
        });
      }

      // Generate upsell
      const result = await generateUpsellForProduct(shop, productId, forceRegenerate);

      // Increment usage counter
      await storage.updateBilling(shop, {
        generationsUsed: billing.generationsUsed + 1,
      });

      res.json(result);
    } catch (error) {
      console.error("Generate upsell error:", error);
      res.status(500).json({ error: "Failed to generate upsell" });
    }
  });

  // API: Approve upsell suggestion
  app.post("/api/upsells/approve", async (req, res) => {
    try {
      const data = approveUpsellRequestSchema.parse(req.body);
      const { productId, shop, selectedText } = data;

      // Get store session
      const session = await storage.getStoreSession(shop);
      if (!session) {
        return res.status(401).json({ error: "Store not authenticated" });
      }

      // Update suggestion status
      const updated = await storage.updateUpsellSuggestion(productId, shop, {
        approvedText: selectedText,
        status: "approved",
        approvedAt: new Date(),
      });

      if (!updated) {
        return res.status(404).json({ error: "Suggestion not found" });
      }

      // Save to Shopify metafield
      const client = createShopifyClient(shop, session.accessToken);
      await setProductMetafield(
        client,
        productId,
        "smartupsell",
        "approved_html",
        `<p>${selectedText}</p>`,
        "single_line_text_field"
      );

      res.json(updated);
    } catch (error) {
      console.error("Approve upsell error:", error);
      res.status(500).json({ error: "Failed to approve upsell" });
    }
  });

  // API: Get all upsell suggestions for a shop
  app.get("/api/upsells/:shop", async (req, res) => {
    try {
      const { shop } = req.params;
      
      // For demo purposes, returning empty array
      // In production, you'd query all suggestions for this shop
      res.json([]);
    } catch (error) {
      console.error("Get upsells error:", error);
      res.status(500).json({ error: "Failed to fetch upsells" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to generate upsell for a product
async function generateUpsellForProduct(
  shop: string,
  productId: string,
  forceRegenerate: boolean = false
): Promise<any> {
  const session = await storage.getStoreSession(shop);
  if (!session) {
    throw new Error("Store session not found");
  }

  const client = createShopifyClient(shop, session.accessToken);
  
  // Fetch product data
  const product = await getProduct(client, productId);
  if (!product) {
    throw new Error("Product not found");
  }

  // Fetch related products for context
  const relatedProducts = await getRelatedProducts(client, product, 5);

  // Get shop info for store name
  const shopInfo = await getShopInfo(client);

  // Generate AI suggestions
  const suggestions = await generateUpsellSuggestions({
    product,
    storeName: shopInfo.name || shop,
    relatedProducts,
  });

  // Save to storage
  if (forceRegenerate) {
    const updated = await storage.updateUpsellSuggestion(productId, shop, {
      suggestions,
      status: "pending",
      generatedAt: new Date(),
    });
    return updated;
  } else {
    const created = await storage.createUpsellSuggestion({
      productId,
      shop,
      suggestions,
      status: "pending",
    });
    return created;
  }
}
