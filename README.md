# Villa Aurora — Scroll-Driven 3D Architectural Walkthrough

Production-ready interactive 3D villa tour built with React + TypeScript + Vite + Three.js / React Three Fiber + Tailwind CSS + GSAP ScrollTrigger.

## Features

- Full scroll-driven cinematic camera path (CatmullRomCurve3 + damp)
- Procedural modular villa with **merged geometries** (BufferGeometryUtils)
- **Instancing** for dining chairs, ceiling spots, railing posts
- Optimized shadows (1024 map, ContactShadows frames=1, mobile off)
- PBR-style materials (StandardMaterial, cheap glass)
- Luxury minimal HUD (room cards, stage rail, CTA)
- prefers-reduced-motion support + skip tour
- Ready to swap procedural model with `villa.glb`

## Quick Start

```bash
cd villa-app
npm install
npm run dev
```

Open the URL shown (usually http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Project Structure

```
src/
  data/tourConfig.ts      # Camera keyframes + room metadata
  components/
    Scene3D.tsx           # Canvas, lights, environment
    VillaModel.tsx        # Merged structure + Instanced furniture
    CameraRig.tsx         # Scroll-linked camera
    OverlayHUD.tsx        # UI overlay
    Loader.tsx
  App.tsx                 # GSAP ScrollTrigger glue
```

## Replace with real GLB

1. Put file at `public/models/villa.glb`
2. In `VillaModel.tsx` use `useGLTF('/models/villa.glb')`
3. Retarget `tourConfig.ts` positions to match the model

## Performance notes

- `dpr={[1, 1.5]}`, `frameloop="demand"`
- Shadow map 1024, interior lights without castShadow
- Structure + furniture merged; chairs/spots/posts instanced

## Deploy to Vercel

### Option A — CLI (fastest)

```bash
npm i -g vercel
cd villa-app
npm install
vercel login
vercel --prod
```

### Option B — GitHub

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo
4. Framework Preset: Vite
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Deploy

Live URL will look like: `https://villa-walkthrough-xxxx.vercel.app`
