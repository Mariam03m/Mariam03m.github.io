# Mariam Mohamed Thabet: Portfolio Website

A fast, accessible, responsive personal portfolio for attracting freelance clients on Upwork.

**Stack:** plain HTML + CSS + vanilla JavaScript. No build step, no dependencies, no framework to maintain.
Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts and fall back to system fonts offline.

## Run locally

Option A: just double-click `index.html`.

Option B (recommended, closest to production):

```bash
cd mariam-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

(or `npx serve .` if you use Node)

## Project structure

```
mariam-portfolio/
├── index.html        # page shell + SEO metadata
├── css/styles.css    # design tokens (colors, fonts) at the top
├── js/content.js     # ALL your text, links, skills, services, projects  ← edit this
├── js/main.js        # renders content.js into the page + interactions
├── assets/           # favicon and project artwork
└── .github/workflows/ # automatic GitHub Pages deployment
```

## Customize (everything lives in `js/content.js`)

Search the file for `TODO`, then replace:

1. **Links**: email, LinkedIn, GitHub, and your **Upwork profile URL** (`links` block). These feed the nav, hero and contact section.
2. **GitHub links**: set `github: "https://github.com/..."` on each project. Leave `""` to show a "Repository coming soon" tag.
3. **Add projects** to the *AI & Machine Learning* and *Web Development & AI Applications* cards by filling their `items: []` array. Uncomment the example line and edit it. Each item can have `title`, `text`, `tech`, `github` and `live`.
4. **Certificates**: add entries to `training` (example is commented in the file).
5. **Education dates**: uncomment `period` under your degree if you want to show years.
6. **Colors / fonts**: edit the variables at the top of `css/styles.css`.

Then update the SEO bits in `index.html` `<head>`: the `canonical` and `og:url` URLs (`https://your-domain.example/`) once you know where the site will live. Optionally add an `og:image` (1200×630) for nicer link previews.

## Publish with GitHub Pages

This site is configured to deploy automatically whenever changes are pushed to `main`.

1. Create a **public** GitHub repository named `Mariam03m.github.io`.
2. Push the contents of this folder to its `main` branch.
3. If prompted, open **Settings → Pages** and choose **GitHub Actions** as the source.
4. Wait for the `Deploy static portfolio` workflow to finish. The site will be available at <https://mariam03m.github.io/>.

Then paste the live URL into your Upwork profile's website/portfolio fields.

## Notes

- No fake testimonials, metrics or client work: only what you provided.
- Accessible by default: skip link, semantic landmarks, keyboard focus styles, `prefers-reduced-motion` support, AA-contrast text.
