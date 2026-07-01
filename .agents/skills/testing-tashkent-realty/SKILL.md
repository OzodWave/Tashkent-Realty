---
name: testing-tashkent-realty
description: Test the Tashkent Realty Next.js app end-to-end. Use when verifying UI changes, theme updates, or page functionality across landing, project, building, unit, company, and map pages.
---

# Testing Tashkent Realty

## Prerequisites

- Node.js and npm installed
- Dev server running: `cd /home/ubuntu/repos/Tashkent-Realty && npm run dev`
- Server runs on `http://localhost:3000`

## Devin Secrets Needed

- `NEXT_PUBLIC_MAPBOX_TOKEN` (optional) - Required only for testing the actual Mapbox GL map rendering on `/map`. Without it, the map page shows a "Mapbox Token Required" placeholder but the dark theme chrome is still testable.

## Key Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page (light theme) |
| `/map` | Map page (dark theme, requires Mapbox token) |
| `/project/[id]` | Project detail (e.g. `/project/proj-nrg-maftun`) |
| `/project/[id]/building/[buildingId]` | Building selector (e.g. `/project/proj-nrg-maftun/building/bld-nrg-maftun`) |
| `/company/[id]` | Company profile (e.g. `/company/co-nrg`) |

## Test Data

Good buildings for testing the unit selector grid:
- `bld-nrg-maftun` - 16 floors, 4 units/floor (64 total), best for floor quick-nav testing (>6 floors)
- `bld-harizma` - 15 floors, 4 units/floor
- `bld-kokcha` - 12 floors, 3 units/floor
- `bld-gulsaroy` - 10 floors, 4 units/floor

Unit statuses in the grid:
- Green = available (clickable, opens modal)
- Amber/yellow = reserved (disabled)
- Pink/red = sold (disabled)

## Testing Flow

### 1. Landing Page (`/`)
- Verify light/white background (NOT dark)
- Check header: "Tashkent Realty" logo, Uzbek nav items, green "Xaritani ochish" button
- Check hero headline in Uzbek
- Check stats bar: 120+, 8,400+, 18, 11
- Scroll to verify: 6 category cards, featured carousel, district pills, "Qanday ishlaydi?" 3-step section

### 2. Project Detail (`/project/proj-nrg-maftun`)
- Verify light background
- Stats row: Narx oralig'i, Jami xonadonlar, Sotilgan, Mavjud, Tugash sanasi
- Company sidebar card with rating
- "Binosini ko'rish" button (navigate via URL if click target overlaps with header)

### 3. Building Selector (`/project/proj-nrg-maftun/building/bld-nrg-maftun`)
- Verify light background
- Status legend: Mavjud (count), Band (count), Sotilgan (count)
- Floors displayed top to bottom
- Unit blocks colored by status
- Floor quick-nav on left (appears when >6 floors)
- Hover available unit to see tooltip (unit number, area m2, price)

### 4. Unit Modal
- Click a green (available) unit block
- Verify modal opens with "Xonadon [number]" heading
- Check: status badge, SVG floor plan, info cards (Xonalar, Maydon, Yo'nalish, Narx)
- Click "Kompaniya bilan bog'lanish" button
- Verify toast appears and modal closes

### 5. Company Page (`/company/co-nrg`)
- Verify light background
- Company name, rating, "Tashkil etilgan" year
- Projects grid
- "Aloqa ma'lumotlari" contact section
- "Ijtimoiy tarmoqlar" social links

### 6. Map Page (`/map`)
- Verify dark background (NOT light)
- Dark-themed header and filter panel
- Confirms map page was NOT affected by light theme changes

## Known Issues & Tips

- **Modal viewport overflow**: The unit detail modal's info cards and contact button may be below the viewport on smaller screens (768px height). The modal content is scrollable but may need extra scrolling. If the contact button isn't visible, use browser console to scroll and click it programmatically.
- **Click target overlap on project page**: The "Binosini ko'rish" button might overlap with the sticky header's "Xaritani ochish" link when scrolled. Navigate directly via URL as a workaround.
- **Mapbox token**: Without `NEXT_PUBLIC_MAPBOX_TOKEN`, the map page shows a placeholder. The dark theme chrome (header, filter panel background) is still verifiable.
- **Dual theme architecture**: Landing, project, building, unit modal, and company pages use light theme. Only the map page uses dark theme. Both themes are defined in `tailwind.config.ts`.