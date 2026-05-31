# Config documentation (GitHub Pages)

Static site documenting this Neovim configuration.

## Local preview

```bash
cd preview
python3 -m http.server 8080
# open http://localhost:8080
```

## GitHub Pages

1. Repo → **Settings** → **Pages**
2. **Source:** Deploy from branch
3. **Branch:** `master` (or `main`) → folder **`/preview`**
4. Save. Site URL: `https://<user>.github.io/<repo>/` when the repo root is the site, or use the path GitHub shows.

If the site is served from a **subpath** (e.g. `/nvim/preview/`), set the base on `index.html`:

```html
<body data-base="/nvim/preview/">
```

## Theme

- Follows system light/dark preference by default.
- Use the **Dark mode / Light mode** button in the sidebar to override; choice is saved in `localStorage`.

## Structure

- `index.html` — shell; loads page fragments via JavaScript
- `pages/*.html` — content sections (one topic per file)
- `assets/css/style.css` — minimal styles
- `assets/js/app.js` — routing and keybinding search
- `assets/js/keybindings-data.js` — keybinding data by category
