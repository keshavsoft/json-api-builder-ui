import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { returnString as specToHtml } from "json-to-html-zero";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCUMENT_JSON_PATH = path.join(__dirname, "document.json");

export const version = "5.0.0";
export const pageSpec = JSON.parse(fs.readFileSync(DOCUMENT_JSON_PATH, "utf8"));

export { specToHtml };

export function getDocumentSpec() {
    return structuredClone(pageSpec);
}

export function getIndexHtml() {
    return `<!doctype html>\n${specToHtml(pageSpec, 0)}\n`;
}

export default {
    version,
    pageSpec,
    specToHtml,
    getDocumentSpec,
    getIndexHtml
};
