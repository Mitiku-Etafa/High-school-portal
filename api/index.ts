import app, { ensureDbInitialized } from "../app";

export default async function handler(req: any, res: any) {
  // Support both /api/... and stripped /... path from Vercel rewrites
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }

  // Health check endpoint
  if (req.url === "/api/health" || req.url === "/api/health/") {
    try {
      await ensureDbInitialized();
      return res.status(200).json({ status: "healthy", database: "connected" });
    } catch (err: any) {
      return res.status(500).json({ status: "unhealthy", error: err?.message || String(err) });
    }
  }

  try {
    await ensureDbInitialized();
  } catch (err: any) {
    console.error("Vercel Serverless DB init error:", err?.message || err);
  }

  return app(req, res);
}
