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
- `index.html` is the earlier one-page version. GitHub Pages still serves it from `main`, so keep it until the new site is live.
