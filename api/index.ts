import app, { ensureDbInitialized } from "../app";

export default async function handler(req: any, res: any) {
  try {
    await ensureDbInitialized();
  } catch (err: any) {
    console.error("Vercel Serverless DB init error:", err?.message || err);
  }
  return app(req, res);
}
