# PNL Cards

PNL Cards is an open-source, mobile-first crypto PNL card generator built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, and html-to-image.

Choose from 28 distinct visual systems, enter a trade manually or start from an EVM/Solana wallet, add an optional screenshot background, and export a share-ready image as PNG, JPG, WebP, or SVG at up to 4× density.

## Template collections

| Collection | Count | Character |
| --- | --- | --- |
| **Made by Claude** | 8 | Each layout borrows a real object: a drafting plate, a boarding pass, an order book, a notary seal, an aurora, a HUD, a riso print, a contour map. |
| **Made by ChatGPT** | 20 | The founding collection — institutional receipts, chain-native neon, meme posters, and pared-back type. |

## Export

The builder exports exactly what the preview shows:

- **Formats** — PNG (lossless), JPG (smallest), WebP (lossless at roughly half the size), SVG (vector).
- **Resolution** — 1× through 4× (up to 6400 × 3600 landscape).
- **Transparent background** — available for every format except JPG, which has no alpha channel.
- **Copy** to the clipboard as PNG, or **Share** through the native share sheet where the browser supports it.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Routes

- `/` — landing page and template showcase
- `/builder` — card builder, live preview, multi-format export, clipboard and share
- `/templates` — all 28 templates across both collections, with collection and style filters
- `/dashboard` — read-only EVM and Solana portfolio lookup
- `/api/portfolio` — server-only provider route

## Provider configuration

Copy `.env.example` to `.env.local` and add only the providers you want to enable:

```env
ALCHEMY_API_KEY=
ZERION_API_KEY=
HELIUS_API_KEY=
BIRDEYE_API_KEY=
SIMPLEHASH_API_KEY=
```

Keys are read only in server modules. When they are absent or a provider fails, the UI shows a clear fallback and manual card generation remains fully functional.

## Deploy

The app is deploy-ready for Vercel. `vercel.json` pins the framework preset to `nextjs` — without it a project created with the preset set to "Other" serves `public/` as a static site and every app route returns `404: NOT_FOUND`.

Add the provider keys in the Vercel project environment only if wallet lookup is required. No database is used.

## Open source

Source: [github.com/ariefzzz5421/PNL-Cards](https://github.com/ariefzzz5421/PNL-Cards)

Licensed under the [MIT License](./LICENSE).
