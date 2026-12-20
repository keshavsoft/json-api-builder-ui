import { getDocumentSpec } from "./documentSpec.js";
import { specToHtml } from "./specToHtml.js";

export { getDocumentSpec, specToHtml };

/**
 * Returns the full HTML5 document string generated from the pure JSON spec.
 */
export function getIndexHtml(options = {}) {
    return `<!doctype html>\n${specToHtml(getDocumentSpec(options), 0)}\n`;
}

export const pageSpec = getDocumentSpec();
