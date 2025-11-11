# SmartUpsell AI - Installation Guide

## Overview

This guide walks you through installing and testing SmartUpsell AI on your Shopify development store.

---

## Prerequisites

Before you begin, ensure you have:

- ✅ Shopify Partners account (https://partners.shopify.com)
- ✅ Shopify development store
- ✅ OpenAI API key (optional, for AI generation)
- ✅ This Replit project running

---

## Step 1: Configure Replit Secrets

Add the following environment variables in Replit:

### How to Add Secrets:
1. Click the **Tools** icon (🔧) in the left sidebar
2. Select **Secrets**
3. Add each secret below:

### Required Secrets:

| Secret Name | Description | Example Value |
|------------|-------------|---------------|
| `SHOPIFY_API_KEY` | Your app's Client ID | (from Shopify Partners) |
| `SHOPIFY_API_SECRET` | Your app's Client Secret | (from Shopify Partners) |
| `SHOPIFY_SCOPES` | OAuth permissions | `write_products,read_products,write_content,read_content` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` (optional) |

> **Note**: You'll get the SHOPIFY_API_KEY and SHOPIFY_API_SECRET in Step 2.

---

## Step 2: Create Shopify App

### 2.1 Create New App

1. Navigate to https://partners.shopify.com
2. Sign in to your account
3. Click **Apps** in the left sidebar
4. Click **Create app** button
5. Select **Create app manually**
6. Enter app details:
   - **App name**: `SmartUpsell AI`
   - Click **Create**

### 2.2 Configure App URLs

1. Go to the **Configuration** tab
2. Set the following URLs:

   **App URL:**
   ```
   https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev
   ```

   **Allowed redirection URL(s):**
   ```
   https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev/api/auth/callback
   ```

3. Click **Save** at the bottom

### 2.3 Configure API Access Scopes

1. Scroll down to **API access scopes**
2. Select the following scopes:
   - ☑️ `read_products` - Read access to products
   - ☑️ `write_products` - Write access to products
   - ☑️ `read_content` - Read access to metafields
   - ☑️ `write_content` - Write access to metafields
3. Click **Save**

### 2.4 Get API Credentials

1. Go to the **API credentials** tab
2. Find and copy:
   - **Client ID** → This is your `SHOPIFY_API_KEY`
   - **Client secret** → This is your `SHOPIFY_API_SECRET`
3. Click **Reveal token once** to view the secret
4. Copy both values

### 2.5 Add Credentials to Replit

Go back to Replit and add the credentials to your Secrets (see Step 1).

---

## Step 3: Create Development Store (if needed)

If you don't already have a development store:

1. In Shopify Partners, click **Stores** in the left sidebar
2. Click **Add store**
3. Select **Development store**
4. Fill in the store details:
   - **Store name**: Choose a name (e.g., `smartupsell-test`)
   - **Store purpose**: Select appropriate option
   - **Login information**: Set email and password
5. Click **Save**
6. Note your store URL: `your-store-name.myshopify.com`

---

## Step 4: Install the App

### 4.1 Start Installation

1. Open a new browser tab
2. Navigate to the installation URL:

   ```
   https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev/api/auth?shop=YOUR-STORE-NAME.myshopify.com
   ```

   **Replace** `YOUR-STORE-NAME` with your actual store name

   **Example:**
   ```
   https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev/api/auth?shop=smartupsell-test.myshopify.com
   ```

### 4.2 Authorize the App

1. You'll be redirected to Shopify
2. Review the permissions requested
3. Click **Install app**
4. Wait for the OAuth flow to complete
5. You should see a success page or be redirected to your store admin

### 4.3 Verify Installation

1. Log in to your development store admin
2. Go to **Settings** → **Apps and sales channels**
3. Click **Develop apps** tab
4. You should see **SmartUpsell AI** in the list

---

## Step 5: Test the Features

### 5.1 Test Webhook Integration

1. In your Shopify admin, go to **Products**
2. Click **Add product**
3. Fill in product details:
   - **Title**: `Test Product`
   - **Description**: Add a description
   - **Price**: Set a price
4. Click **Save**

**Expected Result:**
- Check Replit console logs
- You should see webhook received message
- If OpenAI key is configured, AI suggestions will be generated

### 5.2 View Webhooks Status

1. In Shopify Partners → Your App → **API credentials**
2. Scroll to **Webhooks** section
3. You should see these webhooks registered:
   - `products/create`
   - `products/update`
   - `app/uninstalled`

### 5.3 Check Admin Extension (Coming Soon)

1. Go to a product page in Shopify admin
2. Look for SmartUpsell AI extension
3. Review AI-generated suggestions
4. Approve or regenerate suggestions

### 5.4 View Storefront Widget (Coming Soon)

1. Go to your storefront
2. Navigate to a product page
3. Look for upsell text under "Add to Cart" button

---

## Troubleshooting

### OAuth Installation Fails

**Symptoms:**
- Redirect fails
- "Invalid HMAC" error
- Authorization denied

**Solutions:**
1. Verify redirect URL matches exactly in Partner Dashboard
2. Check SHOPIFY_API_KEY and SHOPIFY_API_SECRET are correct
3. Ensure URLs use `https://` (not `http://`)
4. Check Replit console logs for detailed errors
5. Try clearing browser cache and cookies

### Webhooks Not Registering

**Symptoms:**
- No webhooks in API credentials section
- Products created but no AI generation

**Solutions:**
1. Check Replit console logs during installation
2. Verify app has `write_products` and `write_content` scopes
3. Ensure server is running and accessible
4. Try uninstalling and reinstalling the app

### AI Generation Not Working

**Symptoms:**
- Products created but no suggestions
- "OpenAI not configured" error

**Solutions:**
1. Verify `OPENAI_API_KEY` is added to Replit Secrets
2. Check OpenAI API key is valid
3. Ensure you have API credits available
4. Check Replit console for specific OpenAI errors

### Server Not Responding

**Symptoms:**
- Installation URL doesn't load
- Connection timeout

**Solutions:**
1. Check that Replit project is running (green indicator)
2. Click **Run** button to restart if needed
3. Verify the Replit URL is correct
4. Check for errors in Replit console

---

## Uninstalling the App

To remove the app from your development store:

1. Go to Shopify admin
2. Navigate to **Settings** → **Apps and sales channels**
3. Click **Develop apps**
4. Find **SmartUpsell AI**
5. Click **Delete app**
6. Confirm deletion

**What happens:**
- App uninstalled webhook fires
- All metafields are cleaned up
- Webhooks are deregistered

---

## Next Steps

### For Development:

1. ✅ Test OAuth flow
2. ✅ Create test products
3. ✅ Verify webhooks fire
4. ✅ Check AI generation (if configured)
5. ✅ Test admin extension workflow
6. ✅ Verify storefront widget display

### For Production:

Before deploying to production:

1. ⚠️ Implement persistent storage (PostgreSQL/MongoDB)
2. ⚠️ Review `server/storage-warning.md`
3. ⚠️ Deploy to production hosting (Render/Fly.io/Vercel)
4. ⚠️ Update Partner Dashboard with production URLs
5. ⚠️ Test thoroughly on multiple stores
6. ⚠️ Submit to Shopify App Store

---

## Support & Documentation

### Additional Resources:

- **README.md** - Project overview and quick start
- **DEPLOYMENT.md** - Production deployment guide
- **CONFIGURATION-GUIDE.md** - Advanced configuration
- **server/storage-warning.md** - Database setup requirements

### Useful Links:

- Shopify Partner Dashboard: https://partners.shopify.com
- Shopify App Development Docs: https://shopify.dev/docs/apps
- OpenAI API Keys: https://platform.openai.com/api-keys
- Replit Documentation: https://docs.replit.com

### Getting Help:

If you encounter issues:

1. Check Replit console logs for errors
2. Review Shopify Partner Dashboard for webhook delivery
3. Verify all environment variables are set correctly
4. Consult the troubleshooting section above
5. Check Shopify's API status page

---

## Appendix: Quick Reference

### Installation URL Template:
```
https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev/api/auth?shop=STORE-NAME.myshopify.com
```

### Required Scopes:
```
write_products,read_products,write_content,read_content
```

### Webhook Topics:
- `products/create`
- `products/update`
- `app/uninstalled`

### Health Check Endpoint:
```
https://f766969b-0cf9-48ef-b321-7502d39acb67-00-zlxx8voyv3fr.worf.replit.dev/api/health
```

---

**Document Version:** 1.0  
**Last Updated:** October 30, 2025  
**App Version:** 1.0.0
