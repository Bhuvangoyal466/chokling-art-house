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

## Future AI blog publishing

The homepage and blog pages share one catalogue. A future server-side job can use the OpenAI API to draft an article, validate the result, and write the finished story to `src/data/publishedStories.json`. The file starts empty. API credentials belong in the publishing job's secrets.

Use a stable lowercase, hyphenated slug as the JSON key. The example below illustrates the format:

```json
{
  "morning-in-bir": {
    "title": "A morning in Bir",
    "excerpt": "A short introduction to the story.",
    "author": "Chokling Art House",
    "date": "November 29, 2026",
    "readTime": "3 min read",
    "category": "Local guides",
    "content": {
      "fullContent": "Article text with paragraphs separated by newline characters.",
      "tags": ["Bir"],
      "relatedPosts": []
    }
  }
}
```

The optional `image` field accepts a public image path or an HTTPS URL. Stories without an image use the existing Himalayan landscape photo. Put new entries first to feature them on the homepage. Reusing a slug updates the existing article at the same URL, including articles from the original collection. Changes appear after a build and deployment. The publishing schedule, choice of model and review process can be added when the editorial workflow is decided.
