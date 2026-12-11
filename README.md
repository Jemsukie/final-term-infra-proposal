# Bayanihan Rural Bank · Infrastructure Proposal (React)

React (Vite) version of the MIT102 final-term infrastructure proposal deck.

## Run

```bash
cd presentation-app
npm install
npm run dev
```

Open the local URL Vite prints. Use **← →** (or Space) to change slides, **N** for speaker notes, **Home** / **End** for first / last.

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

Workflow: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)

On push to `next`, `main`, or `master` (or manual **Actions → Deploy GitHub Pages → Run workflow**), CI builds with `base` = `/<repo>/` and deploys to GitHub Pages.

**One-time repo setup**

1. Repo **Settings → Pages → Build and deployment → Source**: **GitHub Actions**
2. Push this workflow (or run it once via **workflow_dispatch**)
3. Site URL: `https://<owner>.github.io/<repo>/`  
   For this remote: `https://jemsukie.github.io/final-term-infra-proposal/`

## Layout

| Path | Purpose |
|---|---|
| `src/App.jsx` | Slide shell, keyboard nav, scale-to-fit |
| `src/slides/` | One component per slide (18 total) |
| `src/styles/presentation.css` | Deck visuals |
| `public/logos/` | Official brand SVGs (Simple Icons) |

The earlier static HTML deck remains at `../presentation/presentation.html` if you need it.
