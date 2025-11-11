# SmartUpsell AI - Shopify App

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org)
[![Shopify](https://img.shields.io/badge/Shopify-App-96bf48.svg)](https://shopify.dev)

AI-powered upsell recommendations for Shopify products. Generate natural, conversion-optimized upsell text that displays on product pages to boost AOV (Average Order Value).

## ⚠️ Important: Storage Limitation

**This project currently uses in-memory storage which is NOT suitable for production.**

All data (sessions, upsells, billing) is lost when the server restarts. Before deploying to production or submitting to the Shopify App Store, you **MUST** implement persistent storage (PostgreSQL, MongoDB, etc.).

See `server/storage-warning.md` for detailed instructions on implementing persistent storage.

## 🚀 Quick Start

### Prerequisites

- Shopify Partner account ([sign up here](https://partners.shopify.com))
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))
- Node.js 18+ installed
- **For production**: Database (PostgreSQL recommended)

### Installation

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   
   Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

   Required environment variables:
   - `SHOPIFY_API_KEY` - From your Shopify Partner Dashboard
   - `SHOPIFY_API_SECRET` - From your Shopify Partner Dashboard
   - `SHOPIFY_SCOPES` - OAuth permissions (default: `write_products,read_products,write_content,read_content`)
   - `OPENAI_API_KEY` - Your OpenAI API key

3. **Create Shopify App in Partner Dashboard**
   
   - Go to [Shopify Partners](https://partners.shopify.com)
   - Create a new app
   - Set app URL to your deployment URL (on Replit: `https://your-repl.your-username.repl.co`)
   - Set OAuth redirect URL to: `https://your-repl.your-username.repl.co/api/auth/callback`
   - Copy the API Key and Secret to your `.env` file

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Install on a test store**
   
   Navigate to: `https://your-repl.your-username.repl.co/api/auth?shop=your-test-store.myshopify.com`

## 📁 Project Structure

```
/
├── server/
│   ├── routes.ts              # API endpoints, OAuth, webhooks
│   ├── storage.ts             # In-memory data storage
│   ├── config/
│   │   └── shopify.ts         # Shopify configuration
│   └── utils/
│       ├── openai.ts          # AI generation logic
│       └── shopify-api.ts     # Shopify API client
├── extensions/
│   ├── admin-extension/       # Polaris admin UI
│   └── theme-extension/       # Liquid storefront widget
├── client/
│   └── src/
│       └── pages/
│           └── home.tsx       # Landing page
└── shared/
    └── schema.ts              # TypeScript types
```

## 🎯 Features

### For Merchants

- **Automatic AI Generation**: Creates 5-6 upsell suggestions when products are added/updated
- **Merchant Approval**: Review and approve suggestions before they go live
- **Seamless Display**: Approved upsells appear under "Add to Cart" button
- **Theme Compatible**: Works with any Shopify theme
- **Free & Pro Plans**: 20 free generations/month, unlimited with Pro ($9.99/month)

### Technical Features

- ✅ Shopify OAuth 2.0 authentication
- ✅ Webhook handlers (products/create, products/update, app/uninstalled)
- ✅ OpenAI GPT-5 integration
- ✅ Metafield storage (no external database)
- ✅ Content sanitization & profanity filtering
- ✅ Billing API integration
- ✅ Clean uninstall (removes all webhooks & metafields)

## 🔧 API Endpoints

### OAuth Flow
- `GET /api/auth` - Initiates OAuth installation
- `GET /api/auth/callback` - Handles OAuth callback

### Webhooks
- `POST /api/webhooks/products/create` - Triggered when product is created
- `POST /api/webhooks/products/update` - Triggered when product is updated
- `POST /api/webhooks/app/uninstalled` - Triggered when app is uninstalled

### API Routes
- `POST /api/upsells/generate` - Generate AI suggestions for a product
- `POST /api/upsells/approve` - Approve and publish an upsell suggestion
- `GET /api/upsells/:shop` - Get all upsells for a shop
- `GET /api/health` - Health check endpoint

## 🚢 Deployment

### Replit (Development)
- Push to Replit
- Set secrets in Replit Secrets panel
- App automatically runs on HTTPS

### Production (Render/Fly.io/Vercel)

1. **Render.com**
   ```bash
   # Add environment variables in Render dashboard
   # Deploy from GitHub repo
   ```

2. **Fly.io**
   ```bash
   fly launch
   fly secrets set SHOPIFY_API_KEY=xxx SHOPIFY_API_SECRET=xxx OPENAI_API_KEY=xxx
   fly deploy
   ```

3. **Vercel**
   ```bash
   vercel
   vercel env add SHOPIFY_API_KEY
   vercel env add SHOPIFY_API_SECRET
   vercel env add OPENAI_API_KEY
   ```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SHOPIFY_API_KEY` | Shopify app API key | ✅ |
| `SHOPIFY_API_SECRET` | Shopify app API secret | ✅ |
| `SHOPIFY_SCOPES` | OAuth scopes | ✅ |
| `OPENAI_API_KEY` | OpenAI API key | ✅ |
| `SESSION_SECRET` | Session encryption key | Auto-generated |
| `REPLIT_DEV_DOMAIN` | Replit domain | Auto-populated |
| `NODE_ENV` | Environment (development/production) | Optional |

## 🧪 Testing

1. Install app on test store
2. Create or update a product
3. Check admin extension for AI suggestions
4. Approve a suggestion
5. View product page on storefront
6. Verify upsell appears under Add to Cart button

## 📚 Documentation

- [Shopify App Development](https://shopify.dev/docs/apps)
- [Shopify App Bridge](https://shopify.dev/docs/apps/tools/app-bridge)
- [Shopify Polaris](https://polaris.shopify.com/)
- [OpenAI API](https://platform.openai.com/docs)

## 🐛 Troubleshooting

### OAuth Installation Fails
- Verify SHOPIFY_API_KEY and SHOPIFY_API_SECRET are correct
- Check that redirect URL in Partner Dashboard matches your deployment URL

### Webhooks Not Firing
- Ensure your app URL is HTTPS
- Check webhook subscriptions in Shopify admin
- Verify HMAC validation is passing

### AI Generation Fails
- Verify OPENAI_API_KEY is valid
- Check OpenAI API usage limits
- Review server logs for error details

## 📄 License

MIT

## 🤝 Support

For issues and questions:
- Create an issue on GitHub
- Contact support at support@smartupsell.ai
- Check [Shopify Community Forums](https://community.shopify.com/)
