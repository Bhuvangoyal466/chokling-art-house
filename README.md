# Chokling Art House

The website for Chokling Art House in Bir, Himachal Pradesh. Guests can browse rooms and dining options, explore the photo gallery, watch community reels, read stories about Bir, and open the hotel's booking engine.

## Run locally

Use Node.js 20 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production site:

```sh
npm run build
npm run preview
```

## Update the site

- Homepage sections are assembled in `src/pages/Index.tsx`. Each section has its own component in `src/components/`.
- Blog posts live in `src/data/blogData.ts` and appear at `/blogs`.
- Community videos live in `src/assets/reels/`. To add a reel, add its MP4 and pair the filename with the original Instagram reel ID in `src/components/InstagramSection.tsx`.
- Vite generates the production site in `dist/`. The GitHub Actions workflow deploys to Vercel on pushes to `main`.
