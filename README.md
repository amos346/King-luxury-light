# King Luxury Light

A minimalist architectural chandelier and precision electrical engineering landing page built with React, Vite, TypeScript, Tailwind CSS, and Motion.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion/react`)
- **Icons:** Lucide React

## Project Structure

Upload the **entire root directory** (not only `src/`) to GitHub so configuration files, package files, `public/`, and `src/` remain intact:

```text
├── public/
│   ├── favicon.svg
│   └── images/
│       └── og-chandelier.jpg
├── src/
│   ├── assets/
│   │   └── images/          # Bundled chandelier & electrical engineering photos
│   ├── components/
│   │   ├── CollectionModal.tsx
│   │   ├── LuminaireBlueprintSvg.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   └── WhatsAppWidget.tsx
│   ├── data/
│   │   └── lightingData.ts  # ES-imported assets & architectural catalog data
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Image & Asset Loading

- Product and architectural photography in `src/assets/images/` is imported via static ES module imports in `src/data/lightingData.ts`, ensuring Vite fingerprints and bundles every image into `dist/assets/` for production.
- Public static assets (`favicon.svg` and `images/og-chandelier.jpg`) live in `public/` and are referenced with root-relative paths (`/favicon.svg`, `/images/og-chandelier.jpg`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Preview

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` outputs the production bundle to `dist/`.

## Environment Variables

No secret API keys are required to build or run this website. See `.env.example` for optional public client variables (`VITE_*`). Never commit `.env` or `.env.local` files.

## GitHub & Vercel Deployment

1. Create a new GitHub repository and push **all files and folders** from the project root (`package.json`, `package-lock.json`, `index.html`, `vercel.json`, `public/`, `src/`, etc.).
2. Import the repository into Vercel with these settings (preconfigured in `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy. All routes rewrite to `/index.html`, and all bundled images load directly from `/assets/` and `/images/`.
