# My Custom AI App

A modern, 3D-styled static app hub hosted on **GitHub Pages** for showcasing and sharing custom-built apps by category: **Social Media**, **Education**, **Games**, **AI Tools**, **Trading**, **Productivity**, and **Utilities**.

## Features

- **Tactile 3D UI** — floating studio artwork, subtle tilt parallax cards, light/dark studio toggle, and responsive mobile/desktop layout (4×2 category deck on desktop, 2×4 on mobile).
- **Multi-language app descriptions** — every app supports **English (`en`)**, **বাংলা (`bn`)**, **हिन्दी (`hi`)**, and **தமிழ் (`ta`)** directly inside the Details modal, with browser language auto-detection and a one-click Google Translate fallback for apps without built-in translations yet.
- **Per-app Reviews & Comments (Giscus)** — backed by GitHub Discussions (`General` category) with reactions and isolated threads per app (`app:<id>`) plus a general site feedback thread. *(Repo owner: install the free [giscus GitHub App](https://github.com/apps/giscus) on `surajali1996/custom-ai-apps` once to activate posting inside the embedded widget.)*
- **Built-in Google Drive Link Tool** — paste any Google Drive share URL to generate a direct download link (`uc?export=download&id=...`) and a ready-to-paste `apps.json` entry.

## Add or update an app

1. Upload your `.apk` or app file to Google Drive with sharing set to **Anyone with the link → Viewer** (or attach it to a **GitHub Release**).
2. Click **Add Link** on the site, paste the URL, select the category (`Social Media`, `Education`, `Games`, etc.), optionally enter Bengali/Hindi/Tamil descriptions, and click **Copy JSON Entry**.
3. Paste the entry into [`apps.json`](apps.json) and commit to `main`.

## Hide your GitHub username with a free domain

Connect this public repository (`surajali1996/custom-ai-apps`) to:
- **Cloudflare Pages** → `yourbrand.pages.dev`
- **Netlify** → `yourbrand.netlify.app`
- **`is-a.dev`** → `yourbrand.is-a.dev`
