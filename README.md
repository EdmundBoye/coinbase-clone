# Coinbase Clone - React & Tailwind CSS

A full-featured clone of the Coinbase website built with React 18, React Router v6, Recharts, and Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Build

```bash
npm run build
```

## 🌐 Deploy to Netlify

### Option A: Netlify Drop (fastest)
1. Run `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist/` folder onto the page — live in seconds!

### Option B: Connect GitHub repo
1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project"
3. Connect your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy site"

The `netlify.toml` file handles SPA routing automatically.

## 📁 Pages

| Route | Page |
|-------|------|
| `/` | Home - landing page with stats, features, crypto cards |
| `/explore` | Explore - full crypto asset table with search & sort |
| `/asset/:id` | Asset Detail - price chart, stats, buy widget |
| `/learn` | Learn - educational articles with category filters |
| `/signin` | Sign In - email/password + social auth |
| `/signup` | Sign Up - 3-step registration form |

## 🧩 Components

- `Navbar` - Sticky nav with mobile hamburger menu
- `Footer` - Multi-column links footer
- `Button` - Reusable button with variants (primary, secondary, outline, ghost)
- `Card` - Reusable card container
- `Input` - Form input with validation states
- `CryptoRow` - Table row for asset listing
- `CryptoCard` - Card-style asset display with sparkline
- `MiniChart` - Sparkline chart using Recharts
- `PriceChart` - Full area chart with time range selector

## 🎨 Tech Stack

- **React 18** with hooks (useState, useEffect, useMemo, useContext)
- **React Router v6** for client-side navigation
- **Tailwind CSS v3** for all styling
- **Recharts** for price charts and sparklines
- **Vite** as build tool
