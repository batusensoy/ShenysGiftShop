# Sheny's Gift Shop

Modern, frontend-only retail showcase website for **Sheny's Gift Shop**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

This is a **physical-store showcase and discovery website**—there is intentionally no backend, shopping cart, checkout, payment flow, or database.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Easy Content Management

Everything is cleanly separated from UI components so updating the site takes minutes:

### 1. Update Contact Details, Opening Hours & Shop Story
Edit `src/config/site.ts`:
- `contact.addressLines` (set `addressIsPlaceholder: false` once updated)
- `contact.phoneDisplay` & `contact.phoneHref` (E.164 format like `"+905551234567"`)
- `contact.email`
- `contact.whatsappNumber` (digits only like `"905551234567"`)
- `contact.googleMapsUrl`
- `contact.instagramHandle` & `contact.instagramUrl`
- `contact.openingHours`
- `about.storyPlaceholders` & `about.welcomingNote`

### 2. Add, Edit, or Remove Products
1. Place product photos inside `public/images/products/`.
2. Edit `src/data/products.ts` and set:
   - `image`: `"/images/products/your-photo.jpg"`
   - `imageFit`: `"cover"` for styled lifestyle photos or `"contain"` for isolated/tall items that should never be cropped
   - `imagePosition`: optional focal point (e.g. `"center"`, `"50% 30%"`)
   - `imageBackdrop`: `"warm" | "white" | "yellow" | "sky"`
   - `price`: optional display string (omit to hide prices)
   - `featured`: `true` to highlight on the homepage
   - `isPlaceholder`: `false`

### 3. Update Categories
Edit `src/data/categories.ts` to rename, reorder, add, or remove shelves.

### 4. Adjust Brand Palette or Logo
- CSS colour tokens live at the top of `src/app/globals.css` (`:root`).
- Brand logo and storefront images live in `public/images/brand/` and `public/images/store/`.

## Scripts

- `npm run dev` — Run local development server
- `npm run build` — Production build check
- `npm run typecheck` — TypeScript strict type-checking
- `npm run lint` — ESLint check
