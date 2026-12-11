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

## Layout

| Path | Purpose |
|---|---|
| `src/App.jsx` | Slide shell, keyboard nav, scale-to-fit |
| `src/slides/` | One component per slide (18 total) |
| `src/styles/presentation.css` | Deck visuals |
| `public/logos/` | Official brand SVGs (Simple Icons) |

The earlier static HTML deck remains at `../presentation/presentation.html` if you need it.
