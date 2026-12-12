````



# Lunars Computer Company

The official website: a single-page, dependency-free site.

## Preview

```sh
npm run dev
```

Then open `http://localhost:4173`.

## Drop-in assets

- **Font:** place the WOFF2 at `assets/fonts/lunars.woff2`. The `@font-face` rule in `styles.css` already points there. Until it arrives, the page falls back to Berkeley Mono (if installed), then the system monospace face.
- **Favicon:** place `favicon.svg` in the project root (next to `index.html`, i.e. `/home/zei/Projects/site/favicon.svg`). `index.html` already links it as the primary icon; `favicon.ico` there works as a fallback.

## Design notes

- The supplied palette lives in `tokens.css`. Every colour on the page resolves to a token.
- Text is 12px; desktop padding is 60px, mobile padding is 40px.
- Desktop copy is capped at exactly half of the inner page width.
- Dark mode follows the operating system preference.
- There is no build step and no JavaScript.


````
