# Portfolio

The portfolio of Olal David Holifield: a home page, plus a page for each main project. It's built with Next.js as a static export, so the result is plain files that any static host can serve.

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # types and lint
npm run build    # writes the site to out/
npm run preview  # serves out/
```

- Text about me is in `src/content/site.ts`, and the projects are in `src/content/projects.ts`. Adding a project there creates its page.
- The photo is `src/content/photo.jpg`. Use a square picture, at least 800×800.
- The site's address is `url` in `src/content/site.ts`. Change it when the site moves.
- Merging to `main` publishes the site to https://dolal1.github.io through GitHub Actions (`.github/workflows/pages.yml`). Pull requests are checked and built, but not published.
