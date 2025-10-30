import type { Request, Response, NextFunction } from "express";

// Middleware to capture raw body for webhook verification
export function rawBodyMiddleware(req: Request, res: Response, next: NextFunction) {
  if (req.path.startsWith("/api/webhooks/")) {
    let data = "";
    req.setEncoding("utf8");
    
    req.on("data", (chunk) => {
      data += chunk;
    });
    
    req.on("end", () => {
      (req as any).rawBody = data;
      next();
    });
  } else {
    next();
  }
}
