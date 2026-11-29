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

## Blog publishing

The homepage and blog pages share one catalogue. Hand-edited stories can be added to `src/data/publishedStories.json`. The file starts empty. API credentials belong in the publishing job's secrets.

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

The optional `image` field accepts a public image path or an HTTPS URL. Stories without an image use the existing Himalayan landscape photo. Put new entries first to feature them on the homepage. Reusing a slug updates the existing article at the same URL, including articles from the original collection. Changes appear after a build and deployment.

### Weekly Gemini drafts

In repository settings, add a free-tier Gemini key as the Actions secret `GEMINI_API_KEY`. Under Actions → General → Workflow permissions, enable “Allow GitHub Actions to create and approve pull requests”. The workflow requests its own contents and pull request write permissions. An optional Actions variable, `GEMINI_MODEL`, overrides the default `gemini-3.1-flash-lite`.

After the workflow is merged into the default branch, GitHub schedules it for Mondays at 09:17 IST. Use Actions → Weekly blog draft → Run workflow for an immediate run. Every week uses the same branch, `blog/weekly-updates`. The job opens a PR to the default branch when needed. While a PR is open, the next draft is added to it. After a merge, the next draft opens a fresh PR using the same branch name, even if GitHub deleted the branch on merge. A same-week retry reuses the dated file and can finish opening the PR after an interrupted run. A failed API call leaves the site untouched.

Review the article in `src/data/weekly/YYYY-MM-DD.json`, edit any details, then merge to publish through the normal deployment. Each week has its own file so overlapping review periods do not conflict.
