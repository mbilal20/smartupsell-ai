import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { SHOPIFY_CONFIG } from "../config/shopify";

/**
 * Middleware to verify Shopify session tokens from App Bridge
 * This allows admin extensions to make authenticated requests
 */
export function verifySessionToken(req: Request, res: Response, next: NextFunction) {
  // Only apply to API routes that need session token auth
  if (!req.path.startsWith("/api/upsells")) {
    return next();
  }
  
  const authHeader = req.get("Authorization");
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing session token" });
  }
  
  const token = authHeader.substring(7);
  
  try {
    // Verify JWT token using Shopify API secret
    const payload = jwt.verify(token, SHOPIFY_CONFIG.apiSecret, {
      algorithms: ["HS256"],
    }) as { dest: string; aud: string };
    
    // Extract shop from dest (format: https://shop-name.myshopify.com)
    const shopUrl = new URL(payload.dest);
    const shop = shopUrl.hostname;
    
    // Attach shop to request for downstream handlers
    (req as any).shop = shop;
    
    next();
  } catch (error) {
    console.error("Session token verification failed:", error);
    return res.status(401).json({ error: "Invalid session token" });
  }
}
