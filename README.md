# Avanthi Fashions — Luxury Scrolling Storefront

Built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **Framer Motion**, **Lenis Smooth Scroll**, and **Lucide Icons**.

## Brand Colors (Extracted from Your Uploaded Logo)
| Role | Hex | Usage |
|------|-----|-------|
| Deep Ink Wine | `#260710` | Dramatic dark contrast bands (Hero scrim, Aari Studio, Footer) |
| Signature Burgundy | `#45101E` | Wordmark, buttons, marquee ribbon, primary accents |
| Deep Wine | `#742C39` | Secondary headings & labels |
| Rosewood | `#A4545B` | Eyebrows, dividers, `"FASHIONS"` accent |
| Metallic Rose Gold | `#D58184` | Foil shimmer highlights, scroll progress thread, pins |
| Soft Blush | `#E4C5C9` | Hover tints, luminous highlights on dark bands |
| Warm Pearl Ivory | `#FCF9F9` | Primary canvas background |
| Silk Tint | `#F6EFF0` | Alternating editorial surface |

## Replacing Photos with Your Real Instagram Assets
Drop your own photos into `public/assets/` using the same filenames (or update paths in `src/data/catalog.ts`):
- `hero-couture.jpg` — Wide 16:9 hero banner
- `hero-portrait.jpg` — Burgundy saree full portrait (3:4)
- `rose-kanjeevaram.jpg` — Dusty rose silk saree portrait (3:4)
- `aari-detail.jpg` — Aari blouse embroidery close-up (3:4)
- `burgundy-zari-detail.jpg` — Saree zari border / pallu close-up (3:4)
- `bridal-adornment.jpg` — Jewellery & bridal close-up (3:4)
- `ivory-silk-edition.jpg` — Munga / ivory saree portrait (3:4)
- `plum-silk-edition.jpg` — Plum / evening pattu saree portrait (3:4)
- `courtyard-drapery.jpg` — Kurti / chudidhar lifestyle visual (3:4)
- `pearl-editorial.jpg` — Pearl jewellery / kurti close-up (3:4)

Transparent brand logo assets extracted from your uploaded logo:
- `logo-dark.png` (for light ivory backgrounds)
- `logo-light.png` (for dark burgundy backgrounds)
- `logo-mark.png` & `logo-mark-light.png` (geometric `A` monogram)

## Updating Store Details & Catalog
- **WhatsApp, Instagram, YouTube, Address, Hours, Free Shipping threshold:** `src/lib/brand.ts`
- **Products, prices, shades, sizes, lookbook slides, Instagram journal:** `src/data/catalog.ts`

## Commands
```bash
npm install
npm run dev      # Local dev server
npm run build    # Production build in dist/
```
