import app from "./app";

export default function handler(req: any, res: any) {
  // Support both /api/... and stripped /... path from Vercel rewrites
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }

  return app(req, res);
}
