# AN Footwear

Static connect page (plain HTML, CSS and JavaScript). No build step, no dependencies.

## Structure
```
index.html          page markup (edit link URLs and taglines here)
css/style.css       all styles and animations
js/main.js          name letters, taglines, card effects, call copy, parallax, sparkles
assets/bg.webp/jpg  navy and gold satin background (from the client's poster)
assets/an-gold.png  AN monogram recolored to gold (transparent)
assets/an-shine.png brighter copy used for the shine pass
assets/logo.png     favicon / app icon
assets/og.png       link preview image (1200x630)
.nojekyll           tells GitHub Pages to serve files as-is
```

## Edit links, numbers, taglines
Open `index.html`:
- Links: search for `href=`
- Call numbers: `tel:+91...` and the visible text (and `data-call`)
- Taglines: the `<span class="tl">` lines inside `<p class="tagline">`. Keep each under about 22 characters.

## Floating footwear
Gold line-art shoes, flip-flops and chappals float around the page (decoration only, no links).
- Drawn as three SVG symbols at the top of `index.html` (`fw-shoe`, `fw-flip`, `fw-chap`).
- `<div class="floaters">` = pieces inside the card. `<div class="floaters-wide">` = extra pieces beside the card on screens 900px and wider.
- Each piece is one `<span class="fl ...">`. Change its inline values: position (`left/right/top`), `--w` size, `--r` tilt, `--d` pointer-parallax depth, `--t` drift speed, `--flip:-1` to mirror. Delete a line to remove a piece; copy one to add another.
- Motion uses transforms only and switches off with the visitor's reduced-motion setting.

## Before sharing the link
Replace `YOUR-DOMAIN.com` in `index.html` (og:image, og:url, canonical, JSON-LD) with the live address.
WhatsApp only shows the preview image if it is an absolute URL.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000

## Deploy
Vercel / Netlify: drag the folder in.
GitHub Pages: push to the repo root, then Settings > Pages > Deploy from branch (main, / root).
