# Ralph Rayniel Z Villaos — Portfolio

Dark bento-grid portfolio for **Ralph Rayniel Z Villaos (IT)**, built with plain HTML, CSS and JavaScript — no build step.

## Live site
GitHub Pages: https://ralph-project-tech.github.io/ralph-portfolio.github.io/

## Files
| File | Purpose |
|---|---|
| `index.html` | All sections: Home, About, Skills, Projects, Experience, Contact |
| `style.css` | Bento Grid Dark theme + IT circuit background layers |
| `script.js` | Typing effect, counters, skill bars, IntelliBin popup, contact form, résumé download |
| `resume-data.js` | Embedded copy of the résumé PDF (offline download fallback) |
| `Ralph Rayniel Villaos - Resume.pdf` | Résumé (viewed by "View Résumé", downloaded by top-right "Resume") |
| `photo.webp` | Hero portrait |
| `laptop.jpg` | About Me photo |
| `it-background.jpg` | IT-themed page background |
| `intellibin*.jpg`, `intellibin-app-logo.png` | IntelliBin project banner, logo and app screenshots |
| `portfolio-shot.png` | Screenshot thumbnail for the portfolio project card |

## Features
- Responsive Bento Grid Dark layout with floating pill navbar and mobile menu
- Top-right **Resume** button downloads the PDF; **View Résumé** buttons open it in a new tab
- Clickable **IntelliBin** project card opens a popup with actual app screenshots and functions
- Contact form sends messages to **ralphrayniel@gmail.com** via FormSubmit (AJAX)
- Social links: Facebook, Telegram, Gmail (opens Gmail compose), LinkedIn

## Updating the résumé later
1. Replace `Ralph Rayniel Villaos - Resume.pdf` with the new PDF (keep the exact filename).
2. Regenerate `resume-data.js` from the new PDF, or simply ask your assistant to do it.
3. Commit and push — GitHub Pages redeploys in 1–2 minutes.

## Publishing
Repo: `ralph-portfolio.github.io` → Settings → Pages → Deploy from a branch → `main` / `(root)`.
