# Deployment Guide

## Prerequisites
- Node.js v18+
- Firebase Project
- Environment variables configured in `.env`

## Local Development
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`

## Production Build
1. Build the application: `npm run build`
2. Start the production server: `npm start`

## Firebase Setup
Ensure `firebase-applet-config.json` contains your valid Firebase credentials.
Run `deploy_firebase` to push security rules.
