# ⚠️ STORAGE WARNING - PRODUCTION DEPLOYMENT

## Current Implementation

This application currently uses **in-memory storage (MemStorage)** which is **NOT suitable for production**. 

### Critical Limitations

1. **Data Loss on Restart**: All data (sessions, upsells, billing) is lost when the server restarts
2. **No Scalability**: Cannot scale horizontally across multiple servers
3. **Webhook Failures**: Shopify webhooks will fail after server restart due to lost access tokens
4. **No Persistence**: Shop installations, AI generations, and approvals are not persisted

## Required for Production

Before deploying to production or submitting to Shopify App Store, you **MUST** implement persistent storage.

### Option 1: PostgreSQL (Recommended)

1. **Create Database Tables**
   ```sql
   CREATE TABLE store_sessions (
     shop VARCHAR(255) PRIMARY KEY,
     access_token TEXT NOT NULL,
     scope TEXT NOT NULL,
     is_active BOOLEAN DEFAULT true,
     installed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE TABLE upsell_suggestions (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     product_id VARCHAR(255) NOT NULL,
     shop VARCHAR(255) NOT NULL,
     suggestions TEXT[] NOT NULL,
     approved_text TEXT,
     status VARCHAR(50) DEFAULT 'pending',
     generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     approved_at TIMESTAMP,
     UNIQUE(product_id, shop)
   );

   CREATE TABLE billing (
     shop VARCHAR(255) PRIMARY KEY,
     plan VARCHAR(50) DEFAULT 'free',
     generations_used INTEGER DEFAULT 0,
     generations_limit INTEGER DEFAULT 20,
     billing_cycle_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     charge_id VARCHAR(255),
     is_active BOOLEAN DEFAULT true
   );
   ```

2. **Update storage.ts**
   - Replace MemStorage with PostgresStorage
   - Use Drizzle ORM or direct PostgreSQL client
   - Implement proper connection pooling

3. **Add Environment Variable**
   ```
   DATABASE_URL=postgresql://user:password@host:5432/database
   ```

### Option 2: Replit Database

1. Create Replit Database
2. Update storage.ts to use Replit Database client
3. Implement CRUD operations using Replit's key-value store

### Option 3: MongoDB

1. Create MongoDB instance
2. Update storage.ts with MongoDB client
3. Create collections for sessions, suggestions, billing

## Implementation Steps

1. Choose your database solution
2. Create database schema/collections
3. Update `server/storage.ts`:
   ```typescript
   export class PostgresStorage implements IStorage {
     // Implement all interface methods with real database queries
   }

   export const storage = new PostgresStorage();
   ```

4. Test thoroughly:
   - Install app
   - Restart server
   - Verify data persists
   - Test webhooks still work

5. Update deployment configuration with database credentials

## Testing Checklist

- [ ] Install app on test store
- [ ] Create a product (triggers webhook)
- [ ] Approve upsell suggestion
- [ ] **Restart server**
- [ ] Verify webhook still works
- [ ] Verify approved upsells still display
- [ ] Verify billing data persists
- [ ] Uninstall app
- [ ] Verify cleanup works

## Shopify App Store Requirements

Shopify will **reject** your app if:
- Data is not persisted (webhooks fail after restart)
- Access tokens are lost (OAuth breaks)
- Billing data is not tracked properly

## Current Status

🔴 **NOT PRODUCTION READY**

The current implementation is for **development and testing only**. Do not deploy to production or submit to App Store without implementing persistent storage.

## Need Help?

See `README.md` and `DEPLOYMENT.md` for database setup instructions for each hosting platform.
