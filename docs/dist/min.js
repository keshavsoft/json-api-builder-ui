const VOID_TAGS = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
const escAttr = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const escText = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function specToHtml(node, indent = 0) {
    if (!node || !node.tagName) return "";
    const pad = "    ".repeat(indent);
    const tag = node.tagName.toLowerCase();
    const attrs = Object.entries(node.attributes ?? {}).map(([k, v]) => ` ${k}="${escAttr(v)}"`).join("");
    if (VOID_TAGS.has(tag)) return `${pad}<${tag}${attrs}>`;
    const children = Array.isArray(node.children) ? node.children : [];
    const text = node.textContent !== undefined ? escText(node.textContent) : "";
    if (children.length === 0) return `${pad}<${tag}${attrs}>${text}</${tag}>`;
    const inner = children.map((c) => specToHtml(c, indent + 1)).join("\n");
    return `${pad}<${tag}${attrs}>\n${inner}\n${pad}</${tag}>`;
}

export function toDocumentHtml(spec) {
    return `<!doctype html>\n${specToHtml(spec, 0)}\n`;
}

const api = { version: "4.0.0", specToHtml, toDocumentHtml };

if (typeof window !== "undefined") {
    window.ks = window.ks || {};
    window.ks.jsonApiBuilder = window.ks.jsonApiBuilder || {};
    window.ks.jsonApiBuilder.ui = api;
}

export default api;
