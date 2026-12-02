# personal-website

Chengxi Luo's pixel-style portfolio, built with Next.js + MUI and exported as a static site to GitHub Pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Deploy (GitHub Pages)

`.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`, after each
daily `Refresh portfolio data` run, or manually from the Actions tab.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The base path is detected automatically: a repo named `chengxilo.github.io` serves at the root,
any other repo name serves at `https://chengxilo.github.io/<repo>/`.
To preview a sub-path build locally: `NEXT_PUBLIC_BASE_PATH=/personal-website npm run build`.

## Data

`scripts/fetch_prs.py` regenerates `app/data/portfolio.json` (PRs, activity, contribution calendar);
`.github/workflows/refresh-portfolio.yml` runs it daily.
