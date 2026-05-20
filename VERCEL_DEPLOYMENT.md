# Vercel Deployment Guide

1. **Framework Preset**: Vite
2. **Build Command**: `npm run build`
3. **Output Directory**: `dist`
4. **Environment Variables**: Add all `.env` variables in Vercel project settings.
5. **Server Handling**: For full-stack features, ensure the `server.ts` is handled as a serverless function if using standard Vercel setup, or use a custom runtime.
