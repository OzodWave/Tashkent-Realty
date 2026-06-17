# Tashkent Realty — New Construction Discovery Platform (v2)

Discover new residential construction across Tashkent. v2 adds a marketing landing page, Mapbox 3D building fly-in, and real flagship project data.

## What's New in v2

- **Landing page (`/`)** — Hero, stats, category grid, featured carousel, district pills, how-it-works
- **Map at `/map`** — Full-screen dark Mapbox GL map with 3D city buildings + project highlight extrusions
- **Light theme** — Warm off-white UI across landing, project, and unit pages; dark theme scoped to map only
- **Real projects** — Assalom Sohil, Harizma, Ko'kcha Qo'rg'oni, Gulsaroy with realistic unit data

## Setup

```bash
npm install
cp .env.local.example .env.local
# Add your Mapbox token to .env.local
npm run dev
```

**Mapbox token required for `/map`:** Get a free token at [mapbox.com](https://account.mapbox.com/access-tokens/) and set `NEXT_PUBLIC_MAPBOX_TOKEN` in `.env.local`.

## Demo Routes

| URL | What to see |
|-----|-------------|
| **http://localhost:3000/** | New marketing landing page |
| **http://localhost:3000/map** | Interactive 3D map (requires Mapbox token) |
| **http://localhost:3000/map?district=Olmazor** | Map pre-filtered to Olmazor |
| **http://localhost:3000/map?category=comfort** | Comfort-class projects only |
| **http://localhost:3000/project/proj-assalom-sohil** | Assalom Sohil (Golden House, real data) |
| **http://localhost:3000/project/proj-harizma** | Harizma 15-floor tower |
| **http://localhost:3000/project/proj-kokcha** | Ko'kcha Qo'rg'oni — nearly sold out demo |
| **http://localhost:3000/project/proj-gulsaroy** | Gulsaroy (Murad Buildings) |
| **http://localhost:3000/project/proj-assalom-sohil/building/bld-assalom-a** | Unit selector — Block A |
| **http://localhost:3000/project/proj-harizma/building/bld-harizma** | Harizma 15F unit grid |
| **http://localhost:3000/project/proj-kokcha/building/bld-kokcha** | Sold-out visualization demo |
| **http://localhost:3000/company/co-golden** | Golden House developer profile |
| **http://localhost:3000/company/co-murad** | Murad Buildings profile |

## Recommended Demo Flow

1. **Landing** → click "Open Interactive Map"
2. **Map** → click Assalom Sohil pin → camera pitches to 3D view of highlighted building
3. **Preview panel** → "View Details"
4. **Project page** → "View Floor Plan" on Block A
5. **Unit grid** → click a green unit → Request Info toast

For the sold-out demo: go directly to Ko'kcha Qo'rg'oni building selector — almost all units show as sold (gray).
