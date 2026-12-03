# Neopets Tools

An installable, offline-capable web app (PWA) that collects Neopets calculators and helpers.
Plain HTML/CSS/JS with no build step: open `index.html` through any static server.

## Tools

- **Food Club Calculator**: `tools/food-club/`

## Layout

```
index.html              home page, lists the tools in tools.js
tools.js                the tool registry
tools/<slug>/index.html one folder per tool
assets/base.css         shared theme and app bar
assets/pwa.js           registers the service worker (include on every page)
sw.js                   offline cache
manifest.webmanifest    install metadata and icons
```

## Adding a tool

1. Create `tools/<slug>/index.html`. Copy the `<head>` and `<header>` from `tools/food-club/index.html`,
   and keep `<script src="../../assets/pwa.js"></script>` at the end of `<body>`.
2. Add an entry to `tools.js`.
3. Add `"tools/<slug>/"` to `PRECACHE` in `sw.js` and bump `VERSION`.

## Food Club model

Win chances come from `tools/food-club/model.js`: historical win rates by current odds and by whether
the odds moved since opening, built from NeoFoodClub's past rounds. To refresh it with newer rounds:

```
python3 scripts/build_food_club_model.py
```

Then bump `VERSION` in `sw.js`.

## Run locally

```
python3 -m http.server 8000
```
Then open http://localhost:8000/.

## Host on GitHub Pages

Settings → Pages → Source: *Deploy from a branch*, choose the branch and `/ (root)`.
All paths are relative, so it works at `https://<user>.github.io/neopets/`.
