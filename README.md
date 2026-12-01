# zex.dog

Link site for Zexoreus. Plain HTML/CSS, hosted on GitHub Pages.

- `index.html` – main page (safe for YouTube and other platforms)
- `den/index.html` – After Dark (18+ gate, hidden from search engines)
- `assets/` – styles, icons, images

## Editing links
Open the page file, find the `EDIT LINKS HERE` comment, and change the `href`.
`data-goatcounter-click` is the name that click shows under in analytics.

## Analytics
GoatCounter: https://zexoreus.goatcounter.com

## Cache busting
After changing `assets/style.css` or `assets/site.js`, bump the `?v=` value on their
`<link>`/`<script>` tags in both pages so phones don't keep the old copy.
