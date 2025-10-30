import crypto from 'crypto';

// Store for OAuth state nonces (in production, use Redis or database)
const stateStore = new Map<string, { timestamp: number; shop: string }>();

// Clean up expired states (older than 10 minutes)
setInterval(() => {
  const now = Date.now();
  const tenMinutes = 10 * 60 * 1000;
  
  for (const [nonce, data] of stateStore.entries()) {
    if (now - data.timestamp > tenMinutes) {
      stateStore.delete(nonce);
    }
  }
}, 60 * 1000); // Run every minute

/**
 * Generate a secure state nonce for OAuth flow
 */
export function generateStateNonce(shop: string): string {
  const nonce = crypto.randomBytes(32).toString('hex');
  stateStore.set(nonce, {
    timestamp: Date.now(),
    shop,
  });
  return nonce;
}

/**
 * Verify state nonce and return associated shop
 */
export function verifyStateNonce(nonce: string, shop: string): boolean {
  const stored = stateStore.get(nonce);
  
  if (!stored) {
    return false;
  }
  
  // Verify shop matches
  if (stored.shop !== shop) {
    return false;
  }
  
  // Delete nonce after use (one-time use)
  stateStore.delete(nonce);
  
  return true;
}

/**
 * Verify Shopify OAuth HMAC signature
 * Following Shopify's spec: https://shopify.dev/docs/apps/build/authentication-authorization/oauth/getting-started
 */
export function verifyOAuthHmac(
  query: Record<string, any>,
  secret: string
): boolean {
  const { hmac, signature, ...params } = query;
  
  if (!hmac) {
    return false;
  }
  
  // Build message string per Shopify spec:
  // 1. Remove hmac and signature params
  // 2. Sort keys alphabetically
  // 3. Join with = and &
  // 4. Do NOT URL-decode values (already decoded by Express)
  const message = Object.keys(params)
    .sort()
    .map(key => {
      const value = Array.isArray(params[key]) ? params[key][0] : params[key];
      return `${key}=${value}`;
    })
    .join('&');
  
  // Calculate HMAC using SHA-256
  const hash = crypto
    .createHmac('sha256', secret)
    .update(message)
    .digest('hex');
  
  // Timing-safe comparison to prevent timing attacks
  try {
    return crypto.timingSafeEqual(
      Buffer.from(hash, 'hex'),
      Buffer.from(hmac as string, 'hex')
    );
  } catch (e) {
    // Buffers are different lengths (invalid HMAC format)
    return false;
  }
}
