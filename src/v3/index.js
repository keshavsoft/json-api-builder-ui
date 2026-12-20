import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { specToHtml } from "./specToHtml.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCUMENT_JSON_PATH = path.join(__dirname, "document.json");

export const pageSpec = JSON.parse(fs.readFileSync(DOCUMENT_JSON_PATH, "utf8"));

export { specToHtml };

/**
 * Returns the cloned pure JSON document spec (loaded from document.json).
 */
export function getDocumentSpec() {
    return structuredClone(pageSpec);
}

/**
 * Returns the full HTML5 document string generated from document.json.
 */
export function getIndexHtml() {
    return `<!doctype html>\n${specToHtml(pageSpec, 0)}\n`;
}
