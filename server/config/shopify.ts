// Shopify App Configuration
// This file contains all Shopify-specific configuration for the SmartUpsell AI app

export const SHOPIFY_CONFIG = {
  apiKey: process.env.SHOPIFY_API_KEY || '',
  apiSecret: process.env.SHOPIFY_API_SECRET || '',
  scopes: process.env.SHOPIFY_SCOPES || 'write_products,read_products,write_content,read_content',
  hostName: process.env.REPLIT_DEV_DOMAIN || process.env.HOST || 'localhost:5000',
  apiVersion: '2024-01',
  
  // OAuth redirect paths
  authPath: '/api/auth',
  authCallbackPath: '/api/auth/callback',
  
  // Webhook endpoints
  webhooks: {
    productsCreate: '/api/webhooks/products/create',
    productsUpdate: '/api/webhooks/products/update',
    appUninstalled: '/api/webhooks/app/uninstalled',
  },
  
  // Billing configuration
  billing: {
    free: {
      name: 'Free',
      price: 0,
      generationsLimit: 20,
    },
    pro: {
      name: 'Pro',
      price: 9.99,
      generationsLimit: Infinity,
    },
  },
};

// Helper to get the full host URL
export function getHostUrl(): string {
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'https';
  return `${protocol}://${SHOPIFY_CONFIG.hostName}`;
}

// Helper to validate Shopify shop domain
export function isValidShopDomain(shop: string): boolean {
  const shopRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/;
  return shopRegex.test(shop);
}

// Helper to extract shop domain from various formats
export function normalizeShopDomain(shop: string): string {
  // Remove protocol if present
  shop = shop.replace(/^https?:\/\//, '');
  
  // Remove trailing slash
  shop = shop.replace(/\/$/, '');
  
  // Ensure .myshopify.com suffix
  if (!shop.endsWith('.myshopify.com')) {
    shop = `${shop}.myshopify.com`;
  }
  
  return shop;
}
