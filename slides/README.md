# HTML Slide System

A zero-dependency, browser-native slide system I built for producing presentation
decks as plain HTML. Slides are authored as semantic HTML, styled by a small design
system, navigated by a tiny vanilla-JS engine, and exported to pixel-accurate PDF.

This is the **sanitized engine + a synthetic demo deck**. The company-branded
template and all client/project decks are intentionally **not** included.

## Files

| File | Description |
|------|-------------|
| `slide-system.css` | Design system: tokens, layouts (cover / section / content / two-column), components (tables, badges, diagram boxes, bullet lists). |
| `slide-system.js`  | ~220-line vanilla-JS engine: keyboard navigation, fullscreen, overview grid, hash deep-linking, auto-scaling of a fixed 1280×720 canvas to any viewport. |
| `export-pdf.mjs`   | Headless-Chromium (Puppeteer) exporter that screenshots each slide and assembles a landscape PDF with `pdf-lib`. |
| `demo.html`        | A self-contained demo deck (synthetic content only) showcasing the system. |
| `package.json`     | Dependencies for the PDF exporter. |

## How it works

- Each deck is a `.slide-deck` containing `<section class="slide" data-layout="...">`
  elements. Layouts include `cover`, `section`, `content`, `two-column`, and `comparison`.
- The canvas is a fixed **1280×720** (16:9). `slide-system.js` scales it with a CSS
  `transform` so it fills any screen and matches the PDF output exactly.
- Navigation: **← / →** (or click halves), **F** fullscreen, **O** overview grid,
  **Home / End**, and `#<n>` hash deep-linking.

## Usage

### Preview in a browser

```bash
# from this directory
python3 -m http.server 8080
# open http://localhost:8080/demo.html
```

### Export to PDF

```bash
npm install
npm run pdf            # exports demo.html -> demo.pdf
# or:
node export-pdf.mjs <path/to/deck.html> [output.pdf]
```

## Authoring a slide

```html
<section class="slide" data-layout="content">
  <header class="slide-header">
    <div class="slide-title-group"><h2 class="slide-title">My title</h2></div>
    <span class="slide-number"></span>
  </header>
  <div class="slide-body">
    <h3 class="section-heading">A heading</h3>
    <ul class="bullet-list">
      <li><span class="text-bold">Point</span> — detail</li>
    </ul>
    <div class="highlight-box mt-16">Key takeaway.</div>
  </div>
  <footer class="slide-footer">
    <span class="footer-confidential">Anonymized portfolio</span>
  </footer>
</section>
```

## Confidentiality Note

This directory contains only the **generic engine** and a **synthetic demo deck**.
The original company-branded template, brand logo asset, the document-to-slide
generation pipeline, and all client/project decks are **excluded**. No client data,
internal URLs, credentials, or proprietary content are included.
