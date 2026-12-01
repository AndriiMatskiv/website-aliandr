# aliandr.com

One-page website for **Ali Andr Logistics**: road freight within Ukraine and across the EU.

Plain static site (HTML/CSS/JS), no build step. Fonts are self-hosted. The only third-party request is Google Tag Manager (after consent, or with opt-out on Ukrainian device time).

```
index.html               page markup (English text is the default)
404.html                 "page not found" page, with its own texts in all languages
assets/css/styles.css    styles
assets/js/main.js        languages (EN/UA/DE/ES/PL/SV), menus, quote form
assets/js/analytics.js   cookie banner, Tag Manager (only on aliandr.com), events
assets/img/map-europe.svg  base map: Ukraine (incl. Crimea), EU members, neighbours
assets/img/map-dark.svg    simplified dark version of it, shown in the Coverage section
assets/img/              logo variants, favicons, social preview image
assets/fonts/            Montserrat + Inter (latin, latin-ext, cyrillic), OFL licensed
```

## Languages

English lives in `index.html`. Ukrainian, German, Spanish, Polish and Swedish strings are in `assets/js/main.js`
(`I18N.uk`, `I18N.de`, `I18N.es`, `I18N.pl`, `I18N.sv`). Each element with `data-i18n="key"` gets its text from those.
The language comes from `?lang=en|uk|de|es|pl|sv`, then the visitor's last choice, then their browser language.

## Map

`assets/img/map-europe.svg` was generated from Natural Earth 1:50m data (via the `world-atlas` package)
with a Lambert conformal conic projection. Crimea is drawn as part of Ukraine.
The routes, city dots and labels are an inline SVG overlay in `index.html` using the same 1200×774 coordinate space.

## Quote form

There is no backend. Submitting opens the visitor's email app with a pre-filled message to the
address in `data-email` on the form. To receive submissions directly, point the form at a
form service (Formspree, Basin, etc.) or your own endpoint.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Hosting

Hosted on GitHub Pages from the `main` branch (root folder). Every push to `main` redeploys.

To use the aliandr.com domain:

1. At the domain registrar, add DNS records:
   - `A` records for `aliandr.com` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `andriimatskiv.github.io`
2. In the repo's Settings → Pages, set the custom domain to `aliandr.com` and tick "Enforce HTTPS"
   once the certificate is issued.
