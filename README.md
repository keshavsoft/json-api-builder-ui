# json-api-builder-ui

Single source of truth for `json-api-builder` frontend HTML documents — evolving from raw template strings to pure `@keshavsoft/json-to-dom` JSON specifications.

## Structure

```text
json-api-builder-ui/
├── docs/
│   ├── index.html          # Storyteller documentation page
│   └── monaco/
│       └── v1/             # Monaco playground (MonacoEditor class + bindings.json)
└── src/
    ├── v1/                 # Raw HTML template string
    ├── v2/                 # JS @keshavsoft/json-to-dom spec
    └── v3/                 # Pure document.json + specToHtml()
```

## Usage (`v3`)

```js
import { getDocumentSpec, getIndexHtml, pageSpec, specToHtml } from "json-api-builder-ui";

const html = getIndexHtml();
// Returns <!doctype html> generated from src/v3/document.json
```

## Versions

| Version | Export | Source of Truth |
|---|---|---|
| `v1` | `json-api-builder-ui/v1` | JS template string (`indexHtml.js`) |
| `v2` | `json-api-builder-ui/v2` | JS object (`documentSpec.js`) |
| `v3` | `json-api-builder-ui` / `json-api-builder-ui/v3` | Pure JSON (`document.json`) |

## License

ISC © KeshavSoft
