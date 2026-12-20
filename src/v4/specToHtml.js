const VOID_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr"
]);

function escapeAttr(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;");
}

function escapeText(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

/**
 * Recursively converts a @keshavsoft/json-to-dom JSON spec into a formatted HTML string.
 */
export function specToHtml(node, indent = 0) {
    if (!node || !node.tagName) return "";
    const pad = "    ".repeat(indent);
    const tag = node.tagName.toLowerCase();
    const attrs = Object.entries(node.attributes ?? {})
        .map(([k, v]) => ` ${k}="${escapeAttr(v)}"`)
        .join("");

    if (VOID_TAGS.has(tag)) {
        return `${pad}<${tag}${attrs}>`;
    }

    const children = Array.isArray(node.children) ? node.children : [];
    const text = node.textContent !== undefined ? escapeText(node.textContent) : "";

    if (children.length === 0) {
        return `${pad}<${tag}${attrs}>${text}</${tag}>`;
    }

    const inner = children.map((child) => specToHtml(child, indent + 1)).join("\n");
    return `${pad}<${tag}${attrs}>\n${inner}\n${pad}</${tag}>`;
}
