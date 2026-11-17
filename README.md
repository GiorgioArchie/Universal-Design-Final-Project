# Giorgio Schepis Universal Design Guide

A mobile-first, multi-page educational website about universal design for the web. Built with static HTML, CSS, and a tiny amount of vanilla JavaScript; no build step or runtime dependency is required.

Accessibility target: WCAG 2.2 AA. Automated tools are a first-pass check, not a certification.

## Pages

- `index.html` — Introduction and guide overview
- `why.html` — The case for universal design
- `what.html` — Definition, approach, and seven principles
- `how.html` — Technical practices, starter checklist, and references

## Preview locally

Open `index.html` in a browser, or serve this folder with any static file server. For example, from this folder run `python3 -m http.server 8000`, then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and add these files to its root.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the default branch and the `/ (root)` folder, then save.
4. Wait for the Pages deployment and use the URL shown in Settings → Pages. Because all page links are relative, the site also works when published from a repository subpath.

## Accessibility and quality checklist

- [x] Separate pages for Why, What, and How
- [x] Semantic landmarks, page titles, one main heading per page, and skip links
- [x] Native links, visible focus, and keyboard-first navigation
- [x] Responsive layouts starting at narrow mobile widths
- [x] Reduced-motion preference honored in CSS
- [x] External references are descriptive and identify new tabs
- [x] Browser smoke-tested all pages at 320px, 390px, 640px, 768px, and 1440px widths; no horizontal overflow
- [x] Checked page language, title, main landmark, single `h1`, skip link, duplicate IDs, in-page anchors, and new-tab link safety
- [x] Confirmed the first Tab stop reaches the visible skip link
- [x] Axe-core 4.10.3 reports zero automated violations on all pages at 320px, 640px, and 1440px
- [x] WCAG 2.2 target-size rule reports no issues on any page
- [x] Keyboard traversal reaches all links on every page without unexpected focus stops
- [x] HTML validated with html-validate 10; all four pages pass
- [ ] Manually verify at 200% browser zoom
- [ ] Test with a screen reader and invite disabled users to evaluate key tasks

The checks above are a first pass, not proof of accessibility. Screen-reader testing and feedback from disabled people are still recommended before submission. Human testing and lived experience are essential.
