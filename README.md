# Editorial Developer Portfolio (MERN + GSAP + Lenis)

High-contrast editorial developer portfolio inspired by the vermilion/navy typographic aesthetic of *jeanrottner.com*.

## Quick Start

### 1. Start the Backend (`server/`)
```bash
cd server
cp .env.example .env
# Edit .env and add your MONGODB_URI
npm install
npm run dev
```

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api/*` requests to `http://localhost:5000` automatically.

## Customization Checklist
- Replace `[YOUR NAME]` and bio copy in `client/src/components/Hero.jsx`, `AboutSection.jsx`, and `Footer.jsx`.
- Drop a high-contrast portrait photo at `client/public/portrait.jpg` and set `PORTRAIT_SRC = "/portrait.jpg"` in `client/src/components/Hero.jsx` (the built-in duotone SVG silhouette acts as an immediate preview fallback).
- Replace the sample project entries in `client/src/data/projects.js` with your real projects and links.
- Update social URLs (`GITHUB`, `LINKEDIN`, `RESUME`) in `client/src/components/Footer.jsx`.
