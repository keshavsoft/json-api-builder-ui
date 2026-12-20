import renderHtml from "json-renderers-build-html";

export const version = "6.0.0";

/**
 * Compiles any declarative component recipe into a static HTML5 string via json-renderers-build-html.
 */
export function renderComponentHtml({ mainKey, subKey, raka = {}, indent = 0 } = {}) {
    return renderHtml({ mainKey, subKey, raka, indent });
}

/**
 * Returns the full <!doctype html> string built from the `htmlPage.bs5` recipe.
 */
export function getIndexHtml({ raka = {} } = {}) {
    const html = renderHtml({
        mainKey: "htmlPage",
        subKey: "bs5",
        raka
    });
    return `<!doctype html>\n${html}\n`;
}

export default {
    version,
    renderComponentHtml,
    getIndexHtml
};
