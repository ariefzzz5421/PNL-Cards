# PNL Cards

PNL Cards is an open-source, mobile-first crypto PNL card generator built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, and html-to-image.

Choose from 20 distinct visual systems, enter a trade manually or start from an EVM/Solana wallet, add an optional screenshot background, and export a share-ready PNG at 2× density.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Routes

- `/` — landing page and template showcase
- `/builder` — card builder, live preview, PNG download, and clipboard export
- `/templates` — full 20-template **Made by ChatGPT** collection with style filters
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

The app is deploy-ready for Vercel. Add the same keys in the Vercel project environment only if wallet lookup is required. No database is used.

## Open source

Source: [github.com/ariefzzz5421/PNL-Cards](https://github.com/ariefzzz5421/PNL-Cards)

Licensed under the [MIT License](./LICENSE).
