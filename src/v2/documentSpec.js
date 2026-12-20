/**
 * Pure @keshavsoft/json-to-dom compatible document specification (tagName / attributes / children / textContent).
 * Single source of truth for the starter index.html — no raw HTML strings.
 */
export function getDocumentSpec({ title = "KeshavSoft App" } = {}) {
    return {
        tagName: "html",
        attributes: { lang: "en" },
        children: [
            {
                tagName: "head",
                children: [
                    { tagName: "meta", attributes: { charset: "utf-8" } },
                    {
                        tagName: "meta",
                        attributes: {
                            name: "viewport",
                            content: "width=device-width, initial-scale=1"
                        }
                    },
                    { tagName: "title", textContent: title },
                    {
                        tagName: "link",
                        attributes: {
                            href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
                            rel: "stylesheet"
                        }
                    },
                    {
                        tagName: "link",
                        attributes: {
                            href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
                            rel: "stylesheet"
                        }
                    }
                ]
            },
            {
                tagName: "body",
                attributes: { class: "bg-light" },
                children: [
                    {
                        tagName: "main",
                        attributes: { id: "app", class: "container py-4" }
                    },
                    {
                        tagName: "script",
                        attributes: {
                            src: "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"
                        }
                    },
                    {
                        tagName: "script",
                        attributes: {
                            src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js"
                        }
                    },
                    {
                        tagName: "script",
                        attributes: {
                            type: "module",
                            src: "https://keshavsoft.github.io/json-renderers-build-simple/dist/v5/min.js"
                        }
                    },
                    {
                        tagName: "script",
                        attributes: {
                            type: "module",
                            src: "./app.js"
                        }
                    }
                ]
            }
        ]
    };
}
