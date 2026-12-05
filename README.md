# Portfolio

A static site with no build step: open it with any static server, or upload the folder to Netlify, Vercel or GitHub Pages.

## Pages
- **Product & Brand** (`#/`): a grid of project cards, with a page for each project (`#/work/<slug>`).
- **Visuals** (`#/visuals`): a scattered index of your graphic design. Clicking a piece makes it fly into a scrolling column with a mini-map on the left. Clicking the big image opens it full screen, and "‹ All visuals" (or `Esc`) brings back the scattered view. There are no titles or descriptions, only the work.
- Easter egg: click anywhere around the timing billboard and F1 car 5 times in a row (each click within 2 seconds of the last) to open the **Mini GP** window. A "Spam click me!!" box follows the mouse over that area. Extra spam clicks right after it opens don't close it. To change the number of clicks, edit `CLICKS_TO_OPEN` in `js/app.js`. The game isn't built yet, so it shows an "Under construction" screen with the WASD controls (W throttle, S brake, A/D steer); the keycaps light up as you press them. The markup is the `#game` block in `index.html`, the styles are under "Mini GP" in `css/style.css`, and the logic is the `game` module in `js/app.js`.
- Keyboard shortcuts: `P` and `V` switch pages. On Visuals, `Esc` goes back to the index and `↑`/`↓` step through the pieces.

## Editing
Everything you need to change is in **`js/data.js`**:
- `SITE`: your name, role, the short line under your name, the sidebar links (Résumé, LinkedIn, Instagram, X), `email` (the Contact button at the top right opens the visitor's email app with a new message to it), and the time zone used for "My time" on the F1 timing board. "Your time" comes from each visitor's own clock.
- `PROJECTS`: Product & Brand work. `size` sets the card width (`l`=7, `m`=5, `s`=4, `half`=6, `xl`=12 out of 12 per row). Each project page is a case study built from `intro` and `sections`. A section can hold text, a numbered list, a quote, result numbers and images. To add a project, copy an existing entry and change it.
- `VISUALS`: a list of `{ src: 'assets/visuals/your-file.jpg' }`.

The "ak" logo at the top left is plain text in `index.html` (`.brand`), set in Bricolage Grotesque like the page headings. The favicon (`assets/favicon.png`, 64px) and the phone home-screen icon (`assets/apple-touch-icon.png`, 180px) are the same "ak" on a white rounded square; if you change the logo, they need remaking.

The F1 car at the bottom of the sidebar is `assets/car.webp` (a transparent image painted in the site's gold and green, saved at 3x its 150px display width). Its spinning wheels (tyre and rim, with two gold sidewall bands) are `assets/wheel.webp`, placed over the wheels in `css/style.css` (`.wheel`). If you swap the car for a different picture, the wheel positions need redoing.

Put images in `assets/`: each project gets its own folder in `assets/work/`, and Visuals pieces go in `assets/visuals/`.

## Look
The fonts are Bricolage Grotesque (headings) and Instrument Sans (text), both from Google Fonts. The palette is a neutral off-white page `#F9F9F9`, neutral greys `#EEEEEE` (hover fills, pills) and `#E2E2E2` (text selection), ink `#261C16` and taupe `#6A5E55`. Gold `#D9A52B` and green `#0B5A12` appear only on the F1 car and timing board. The colour variables are at the top of `css/style.css`.

## Online
The site is hosted on GitHub Pages at https://adityakaushik.xyz (repository: github.com/RoDAN4745/portfolio). The `CNAME` file holds the domain, and `.nojekyll` tells GitHub to serve the files as they are. To publish a change, commit it and push to the `main` branch; the site updates within a minute or two.

The link preview (the card shown when the address is shared) is `assets/og-image.png`, set in the `og:` tags at the top of `index.html`.

## Run locally
```
python serve.py
```
Then open http://localhost:5178. `serve.py` works like `python -m http.server`, but it tells the browser to check for newer files on every load, so a normal refresh always shows your latest changes.

The CSS and JS links in `index.html` end in `?v=78`. When you put the site online, raise that number after changing those files, so visitors' browsers fetch the new versions instead of using old copies.
