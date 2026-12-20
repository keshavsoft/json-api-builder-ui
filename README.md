# json-api-builder-ui

Single source of truth for `json-api-builder` frontend HTML documents — pure `@keshavsoft/json-to-dom` JSON specifications compiled with [`json-to-html-zero`](https://github.com/keshavsoft/json-to-html-zero), exported for both **Node.js (npm)** and **Browser / GitHub Pages (`window.ks`)**.

## Links

- **GitHub:** https://github.com/keshavsoft/json-api-builder-ui
- **GitHub Pages (Docs):** https://keshavsoft.github.io/json-api-builder-ui/
- **Monaco Playground v3 (Raka ↔ Poka):** https://keshavsoft.github.io/json-api-builder-ui/monaco/v3/
- **Monaco Playground v2 (Single Page):** https://keshavsoft.github.io/json-api-builder-ui/monaco/v2/
- **JSON Bundle (latest):** https://keshavsoft.github.io/json-api-builder-ui/json/index.json
- **Browser Bundle (`window.ks`):** https://keshavsoft.github.io/json-api-builder-ui/dist/min.js
- **npm:** https://www.npmjs.com/package/json-api-builder-ui

---

## Why This Repo Exists

Instead of scattering hardcoded HTML strings or duplicate compilers across CLI tools and editors:

1. **`src/v5/document.json`** is the **single source of truth** written in pure `@keshavsoft/json-to-dom` format (`tagName`, `attributes`, `children`, `textContent`).
2. **`json-to-html-zero`** owns the zero-DOM AST-to-HTML5 compilation (W3C void tags, boolean attributes, `classList`, `rawHtml` slot, entity escaping).
3. **`npm run build`** runs both `build:json` (`docs/json/v5/index.json` + `docs/json/index.json`) and `build:dist` (`docs/dist/v5/min.js` + `docs/dist/min.js`).
4. **`docs/dist/min.js`** attaches **both** `window.ks.jsonToHtml` and `window.ks.jsonApiBuilder.ui` so any browser page can compile JSON → HTML string with zero build step.

---

## Usage in Node.js (npm)

```bash
npm install json-api-builder-ui
```

```js
import { getDocumentSpec, getIndexHtml, pageSpec, specToHtml } from "json-api-builder-ui";

// Full <!doctype html> string compiled by json-to-html-zero from src/v5/document.json
const html = getIndexHtml();

// Pure JSON spec
const spec = getDocumentSpec();
```

---

## Usage in Browser (`window.ks`)

```html
<script type="module" src="https://keshavsoft.github.io/json-api-builder-ui/dist/min.js"></script>
<script type="module">
    const res = await fetch("https://keshavsoft.github.io/json-api-builder-ui/json/index.json");
    const { document: spec } = await res.json();

    const html = window.ks.jsonApiBuilder.ui.toDocumentHtml(spec);
    // Also exposed: window.ks.jsonToHtml.returnString(spec)
    console.log(html);
</script>
```

---

## Structure

```text
json-api-builder-ui/
├── scripts/
│   ├── sync-latest-json.mjs    # npm run build:json → docs/json/
│   └── build-dist.mjs          # npm run build:dist → docs/dist/ (from json-to-html-zero)
├── docs/
│   ├── index.html              # Storyteller docs page
│   ├── json/
│   │   ├── index.json          # Latest JSON bundle (v5)
│   │   └── v5/index.json
│   ├── dist/
│   │   ├── min.js              # Latest browser bundle (window.ks)
│   │   ├── v4/min.js
│   │   └── v5/min.js
│   └── monaco/
│       ├── v1/                 # JSON → HTML
│       ├── v2/                 # JSON → HTML + Live Rendered Preview (single page)
│       └── v3/                 # Raka (JSON input tab) ↔ Poka (HTML + preview tab) via BroadcastChannel
└── src/
    ├── v1/                     # Raw HTML template string
    ├── v2/                     # JS @keshavsoft/json-to-dom spec
    ├── v3/                     # Pure document.json + local specToHtml()
    ├── v4/                     # docs/json & docs/dist exports
    └── v5/                     # Pure document.json compiled via json-to-html-zero
```

---

## Versions

| Version | Export | Compiler |
|---|---|---|
| `v1` | `json-api-builder-ui/v1` | JS template string (`indexHtml.js`) |
| `v2` | `json-api-builder-ui/v2` | JS object (`documentSpec.js`) |
| `v3` | `json-api-builder-ui/v3` | Pure JSON + local `specToHtml()` |
| `v4` | `json-api-builder-ui/v4` | Pure JSON + `docs/json/` + `docs/dist/` (`window.ks`) |
| **`v5`** | `json-api-builder-ui` / `./v5` | Pure JSON + **`json-to-html-zero`** + Raka ↔ Poka (`monaco/v3`) |

## License

ISC © KeshavSoft
