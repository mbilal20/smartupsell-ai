import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { verifySessionToken } from "./middleware";

const app = express();

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown
  }
}
app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

// Verify session tokens from Shopify App Bridge (for admin extension requests)
app.use(verifySessionToken);

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
    
    // Log configuration status for Shopify app
    const shopifyConfigured = Boolean(process.env.SHOPIFY_API_KEY && process.env.SHOPIFY_API_SECRET);
    const openaiConfigured = Boolean(process.env.OPENAI_API_KEY);
    
    console.log("\n🚀 SmartUpsell AI Server Status:");
    console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`   Shopify configured: ${shopifyConfigured ? "✅" : "❌ (add SHOPIFY_API_KEY and SHOPIFY_API_SECRET)"}`);
    console.log(`   OpenAI configured: ${openaiConfigured ? "✅" : "❌ (add OPENAI_API_KEY)"}`);
    
    if (process.env.REPLIT_DEV_DOMAIN) {
      console.log(`   Replit URL: https://${process.env.REPLIT_DEV_DOMAIN}`);
      console.log(`   Install URL: https://${process.env.REPLIT_DEV_DOMAIN}/api/auth?shop=YOUR_STORE.myshopify.com`);
    }
    console.log("");
  });
})();
