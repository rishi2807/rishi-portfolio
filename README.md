# writerishi.com

Personal portfolio and writing site for Rishi Sharma, Lead AI Content Designer at Birdeye. Built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages via GitHub Actions.

## Local development

```bash
npm install
npm run dev
```

To produce a production build in `_site/` (including Open Graph PNG images):

```bash
npm run build
```

## How to publish a post

1. Copy `templates/post-template.md` into `src/writing/posts/your-post-slug.md`.
2. Fill in the front matter at the top:
   - `title`, `shortTitle`, `description`, `date` (YYYY-MM-DD), `category`, and `tags` (keep `posts` in `tags`).
   - Set `ogImage: "/assets/og/your-post-slug.png"` and `permalink: "/writing/posts/your-post-slug/"`.
3. Write the post in Markdown (see `docs/WRITERISHI_VOICE_AND_WRITING_GUIDE.md` for voice and editing rules).
4. Run `npm run build` (or preview with `npm run dev`). The build script automatically generates `src/assets/og/your-post-slug.png`, updates `/writing/`, tag pages, `/writing/feed.xml`, and `/sitemap.xml`.
5. Commit and push to `main`. GitHub Actions builds and deploys the site automatically.

## Connecting Kit (ConvertKit) newsletter sign-up

1. Create a form in [Kit](https://kit.com) and copy its numeric form ID.
2. Open `src/_data/site.json` and set `"kitFormId": "YOUR_FORM_ID"`.
3. Rebuild and push. Every newsletter box (homepage, case studies, and blog posts) will automatically switch from the placeholder state to a live Kit sign-up form.

## GitHub Pages deployment

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `_site` and deploys it to `writerishi.com`.
