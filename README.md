# Architecture Tuition Multi-page Website Package

This is the GitHub-ready package for the latest multi-page version of the site.

## Files

- `index.html` — main website file
- `style.css` — all styling
- `script.js` — page switching logic for the multi-page feel
- `README.md` — this guide

## What to edit first

Open `index.html` and replace:
- `Your Brand Name`

Open `script.js` and replace:
- `hello@yourbrand.co.uk`
- `+44 (0)000 000 0000`
- About text
- Any service wording
- Any portfolio captions

## Background and font

This version uses:
- white background
- Minion Pro font stack with serif fallbacks

If Minion Pro is not installed on the viewer’s machine, it will fall back to Georgia / Times.

## How to upload to GitHub

1. Create a new GitHub repository.
2. Open the repo.
3. Click Add file → Upload files.
4. Upload:
   - `index.html`
   - `style.css`
   - `script.js`
5. Commit the files.

## How to make it live with GitHub Pages

1. In the repository, click Settings.
2. Click Pages in the left sidebar.
3. Under Build and deployment:
   - Source: Deploy from a branch
   - Branch: main
   - Folder: /root
4. Save.

GitHub will publish the site and give you a live URL.

## How to edit later

- Edit structure/content in `script.js`
- Edit styling in `style.css`
- Edit the page title in `index.html`

## Important note

This behaves like a multi-page site, but it is technically a lightweight single static site with separate page views handled in JavaScript. That keeps it simple for GitHub Pages.
