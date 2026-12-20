# json-api-builder-ui

Single source of truth for `json-api-builder` frontend HTML documents — pure `@keshavsoft/json-to-dom` JSON specifications exported for both **Node.js** and **browser/GitHub Pages**.

## Structure

```text
json-api-builder-ui/
├── scripts/
│   └── sync-latest-json.mjs    # npm run build:json → docs/json/
├── docs/
│   ├── index.html              # Storyteller docs page
│   ├── json/
│   │   ├── index.json          # Latest JSON bundle (v4)
│   │   └── v4/index.json
│   ├── dist/
│   │   ├── min.js              # Latest browser bundle (window.ks.jsonApiBuilder.ui)
│   │   └── v4/min.js
│   └── monaco/
│       ├── v1/                 # JSON → HTML
│       └── v2/                 # JSON → HTML + Live Rendered Preview
└── src/
    ├── v1/                     # Raw HTML template string
    ├── v2/                     # JS @keshavsoft/json-to-dom spec
    ├── v3/                     # Pure document.json + specToHtml()
    └── v4/                     # Latest default + docs/json & docs/dist exports
```

## Browser Usage (`window.ks`)

```html
<script type="module" src="https://keshavsoft.github.io/json-api-builder-ui/dist/min.js"></script>
<script type="module">
    const res = await fetch("https://keshavsoft.github.io/json-api-builder-ui/json/index.json");
    const { document: spec } = await res.json();
    const html = window.ks.jsonApiBuilder.ui.toDocumentHtml(spec);
</script>
```

## Node.js Usage (`v4`)

```js
import { getDocumentSpec, getIndexHtml, pageSpec, specToHtml } from "json-api-builder-ui";
```

## License

ISC © KeshavSoft
