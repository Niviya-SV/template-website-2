# SOLSTICE — Campaign Website (React + Vite)
Static frontend campaign template for Wander with Food. No backend, payments or database.

## Run locally
    npm install
    npm run dev
## Build
    npm run build && npm run preview
## Images
Add the 15 photos listed in IMAGE_CHECKLIST.md to `public/images/` using the exact filenames. Missing images show a labelled fallback.
## Deploy to GitHub Pages
1. Push to a GitHub repository's `main` branch.
2. Settings → Pages → Source: **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds with `VITE_BASE=/<repo-name>/`, taken automatically from the repository name, and deploys.
