import crypto from 'crypto';
import type { ShopifyProduct } from '@shared/schema';

export interface ShopifyAPIClient {
  shop: string;
  accessToken: string;
}

// Create Shopify API client for a specific shop
export function createShopifyClient(shop: string, accessToken: string): ShopifyAPIClient {
  return { shop, accessToken };
}

// Make authenticated requests to Shopify Admin API
async function shopifyRequest<T>(
  client: ShopifyAPIClient,
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `https://${client.shop}/admin/api/2024-01/${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': client.accessToken,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Shopify API error: ${response.status} ${errorText}`);
  }

  return response.json();
}

// Get product by ID
export async function getProduct(
  client: ShopifyAPIClient,
  productId: string
): Promise<ShopifyProduct | null> {
  try {
    const data = await shopifyRequest<{ product: any }>(
      client,
      `products/${productId}.json`
    );
    return data.product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

// Get related products (same type or vendor)
export async function getRelatedProducts(
  client: ShopifyAPIClient,
  product: ShopifyProduct,
  limit: number = 5
): Promise<ShopifyProduct[]> {
  try {
    const query = product.product_type
      ? `product_type:${product.product_type}`
      : product.vendor
      ? `vendor:${product.vendor}`
      : '';
    
    if (!query) return [];

    const data = await shopifyRequest<{ products: any[] }>(
      client,
      `products.json?limit=${limit}&fields=id,title,handle,variants`
    );
    
    return data.products.filter((p: any) => p.id !== product.id);
  } catch (error) {
    console.error('Error fetching related products:', error);
    return [];
  }
}

// Create or update product metafield
export async function setProductMetafield(
  client: ShopifyAPIClient,
  productId: string,
  namespace: string,
  key: string,
  value: string,
  type: string = 'single_line_text_field'
): Promise<boolean> {
  try {
    await shopifyRequest(
      client,
      `products/${productId}/metafields.json`,
      {
        method: 'POST',
        body: JSON.stringify({
          metafield: {
            namespace,
            key,
            value,
            type,
          },
        }),
      }
    );
    return true;
  } catch (error) {
    console.error('Error setting metafield:', error);
    return false;
  }
}

// Delete all metafields for a namespace
export async function deleteProductMetafields(
  client: ShopifyAPIClient,
  productId: string,
  namespace: string
): Promise<boolean> {
  try {
    const data = await shopifyRequest<{ metafields: any[] }>(
      client,
      `products/${productId}/metafields.json?namespace=${namespace}`
    );
    
    for (const metafield of data.metafields) {
      await shopifyRequest(
        client,
        `products/${productId}/metafields/${metafield.id}.json`,
        { method: 'DELETE' }
      );
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting metafields:', error);
    return false;
  }
}

// Register webhooks
export async function registerWebhook(
  client: ShopifyAPIClient,
  topic: string,
  address: string
): Promise<boolean> {
  try {
    await shopifyRequest(
      client,
      'webhooks.json',
      {
        method: 'POST',
        body: JSON.stringify({
          webhook: {
            topic,
            address,
            format: 'json',
          },
        }),
      }
    );
    return true;
  } catch (error) {
    console.error(`Error registering webhook ${topic}:`, error);
    return false;
  }
}

// Delete all webhooks for this app
export async function deleteAllWebhooks(
  client: ShopifyAPIClient
): Promise<boolean> {
  try {
    const data = await shopifyRequest<{ webhooks: any[] }>(
      client,
      'webhooks.json'
    );
    
    for (const webhook of data.webhooks) {
      await shopifyRequest(
        client,
        `webhooks/${webhook.id}.json`,
        { method: 'DELETE' }
      );
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting webhooks:', error);
    return false;
  }
}

// Verify webhook authenticity
export function verifyWebhook(
  body: string,
  hmacHeader: string,
  secret: string
): boolean {
  const hash = crypto
    .createHmac('sha256', secret)
    .update(body, 'utf8')
    .digest('base64');
  
  return hash === hmacHeader;
}

// Generate OAuth URL for installation
export function generateAuthUrl(shop: string, apiKey: string, scopes: string, redirectUri: string): string {
  const nonce = crypto.randomBytes(16).toString('hex');
  
  return `https://${shop}/admin/oauth/authorize?` +
    `client_id=${apiKey}&` +
    `scope=${scopes}&` +
    `redirect_uri=${redirectUri}&` +
    `state=${nonce}`;
}

// Exchange auth code for access token
export async function getAccessToken(
  shop: string,
  apiKey: string,
  apiSecret: string,
  code: string
): Promise<string> {
  const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: apiKey,
      client_secret: apiSecret,
      code,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to get access token');
  }

  const data = await response.json();
  return data.access_token;
}

// Get shop information
export async function getShopInfo(client: ShopifyAPIClient): Promise<any> {
  const data = await shopifyRequest<{ shop: any }>(client, 'shop.json');
  return data.shop;
}
