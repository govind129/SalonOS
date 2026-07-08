import { type Request, type Response, type NextFunction } from "express";
import { logger } from "../lib/logger";

/**
 * Middleware that guards admin-only routes with a Bearer token.
 *
 * In production the token must match ADMIN_API_KEY exactly.
 * In development (NODE_ENV !== "production") an absent or mismatched
 * ADMIN_API_KEY env var degrades gracefully with a warning so local
 * development doesn't require manual key setup.
 */
export function adminAuth(req: Request, res: Response, next: NextFunction): void {
  const expectedKey = process.env.ADMIN_API_KEY;

  // Dev mode without a key configured → warn once and allow through
  if (!expectedKey) {
    if (process.env.NODE_ENV !== "production") {
      logger.warn(
        "ADMIN_API_KEY is not set — admin routes are unprotected (dev mode only)",
      );
      next();
      return;
    }
    // Production without a key → deny all
    res.status(503).json({ error: "Server is not configured for admin access." });
    return;
  }

  const authHeader = req.headers.authorization ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";

  if (!token || token !== expectedKey) {
    res.status(401).json({ error: "Unauthorized. Valid admin key required." });
    return;
  }

  next();
}
