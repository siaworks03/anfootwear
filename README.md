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

## Before sharing the link
Replace `YOUR-DOMAIN.com` in `index.html` (og:image, og:url, canonical, JSON-LD) with the live address.
WhatsApp only shows the preview image if it is an absolute URL.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000

## Deploy
Vercel / Netlify: drag the folder in.
GitHub Pages: push to the repo root, then Settings > Pages > Deploy from branch (main, / root).
