import { createApp } from '@shopify/app-bridge';
import { getSessionToken } from '@shopify/app-bridge/utilities';

// Initialize App Bridge
const app = createApp({
  apiKey: window.ENV?.SHOPIFY_API_KEY || '',
  host: new URLSearchParams(window.location.search).get('host') || '',
});

/**
 * Make authenticated API requests through Shopify App Bridge
 * This ensures requests include the proper session token
 */
export async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  // Get session token from App Bridge
  const token = await getSessionToken(app);
  
  // Add authorization header
  const headers = new Headers(options.headers);
  headers.append('Authorization', `Bearer ${token}`);
  
  return fetch(url, {
    ...options,
    headers,
  });
}

export { app };
