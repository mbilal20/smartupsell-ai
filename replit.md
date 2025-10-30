# SmartUpsell AI - Shopify App

## Project Overview
SmartUpsell AI is a public Shopify app designed for the Shopify App Store that generates AI-powered upsell recommendations for products. The app uses OpenAI's GPT models to create natural, conversion-optimized upsell text that merchants can approve and display on their storefronts.

## Architecture

### Type
- **Public Shopify App** (OAuth 2.0 authentication)
- **No external dashboard** - all UI embedded in Shopify
- **Portable deployment** - runs on Replit for dev, deployable to Render/Fly.io/Vercel for production

### Components

1. **Backend (Express + Node.js)**
   - Shopify OAuth flow for app installation
   - Webhook handlers (products/create, products/update, app/uninstalled)
   - OpenAI API integration for AI text generation
   - Shopify Admin API integration for metafields and product data
   - Billing API integration (Free/Pro plans)

2. **Admin App Extension**
   - Embedded in Shopify Admin using Polaris UI
   - Displays 5-6 AI-generated upsell suggestions per product
   - Allows merchants to approve or regenerate suggestions
   - Writes approved text to product metafields

3. **Theme App Extension**
   - Liquid template for storefront display
   - Renders approved upsell text under "Add to Cart" button
   - Fully compatible with theme editor
   - Automatically adapts to merchant's theme styling

## Data Model

### Store Sessions
- Tracks installed shops and OAuth access tokens
- Fields: shop, accessToken, scope, isActive, installedAt

### Upsell Suggestions
- AI-generated upsell text per product
- Fields: productId, shop, suggestions[], approvedText, status, generatedAt, approvedAt

### Billing
- Subscription plan tracking
- Fields: shop, plan (free/pro), generationsUsed, generationsLimit, billingCycleStart

## Key Features

1. **Automatic AI Generation**: Webhooks trigger AI generation when products are created/updated
2. **Merchant Approval**: All AI suggestions require merchant review before going live
3. **Metafield Storage**: Uses Shopify metafields (no external database required)
4. **Content Safety**: Built-in sanitization and profanity filtering
5. **Billing Integration**: Free plan (20 generations/month), Pro plan ($9.99/month unlimited)
6. **Clean Uninstall**: Removes all metafields and webhooks when app is uninstalled

## Environment Variables

Required for full functionality:
- `OPENAI_API_KEY` - For AI text generation
- `SHOPIFY_API_KEY` - App API key from Partner Dashboard
- `SHOPIFY_API_SECRET` - App API secret from Partner Dashboard
- `SHOPIFY_SCOPES` - OAuth permissions: `write_products,read_products,write_content,read_content`
- `SESSION_SECRET` - For session management (auto-generated)

## Project Structure

```
/
├── server/
│   ├── routes.ts              # API endpoints
│   ├── storage.ts             # In-memory data storage
│   ├── config/
│   │   └── shopify.ts         # Shopify configuration
│   └── utils/
│       ├── openai.ts          # AI generation logic
│       └── shopify-api.ts     # Shopify API client
├── extensions/
│   ├── admin-extension/       # Polaris admin UI
│   │   └── src/Index.tsx
│   └── theme-extension/       # Liquid storefront widget
│       └── blocks/upsell-widget.liquid
├── shared/
│   └── schema.ts              # TypeScript types and Zod schemas
└── replit.md                  # This file
```

## Deployment Notes

### Development (Replit)
- Replit provides HTTPS automatically
- Use Replit secrets for environment variables
- OAuth redirect URLs must point to Replit domain

### Production (Render/Fly.io/Vercel)
- Ensure HTTPS is enabled
- Set all environment variables
- Update OAuth redirect URLs in Shopify Partner Dashboard
- App is fully portable - no Replit-specific dependencies

## User Preferences

None specified yet.

## Recent Changes

- 2025-10-30: Complete MVP implementation
- Created comprehensive data models (store sessions, upsell suggestions, billing)
- Built admin extension with Polaris UI for merchant approval workflow
- Created theme extension for storefront upsell display
- Implemented complete Express backend with OAuth flow and webhook handlers
- Integrated OpenAI GPT-5 for AI-powered upsell text generation
- Added Shopify API utilities for metafield management and product fetching
- Created beautiful landing page showcasing app features and pricing
- Added deployment configurations for Render, Fly.io, Vercel
- Implemented billing tracking (Free/Pro plans)
- Added comprehensive error handling and logging
- Created detailed README and deployment documentation

## Next Steps

1. Implement Express backend with OAuth and webhook routes
2. Connect admin extension to backend API
3. Test OAuth installation flow
4. Test AI generation and approval workflow
5. Prepare for Shopify App Store submission
