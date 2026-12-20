/**
 * Pure JSON-to-DOM page spec (no hardcoded HTML).
 */
export const pageSpec = {
    tag: "div",
    attrs: { class: "card shadow-sm" },
    children: [
        {
            tag: "div",
            attrs: { class: "card-body" },
            children: [
                {
                    tag: "h1",
                    attrs: { class: "h4 card-title mb-2" },
                    text: "KeshavSoft Live UI"
                },
                {
                    tag: "p",
                    attrs: { class: "card-text text-muted" },
                    text: "Rendered dynamically from JSON spec supplied by json-api-builder-ui (v1)."
                },
                {
                    tag: "button",
                    attrs: { id: "loadBtn", type: "button", class: "btn btn-primary" },
                    text: "Load /receipts/show"
                },
                {
                    tag: "pre",
                    attrs: { id: "output", class: "mt-3 p-3 bg-body-tertiary border rounded" },
                    text: "Click the button to fetch data..."
                }
            ]
        }
    ]
};
