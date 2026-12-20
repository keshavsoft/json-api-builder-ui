import { specToHtml } from "../../../../../src/v3/specToHtml.js";

let context = { jsonEditor: null, htmlEditor: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const convertAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    const htmlStatusEl = document.getElementById("htmlStatusId");

    try {
        const parsed = JSON.parse(context.jsonEditor.getValue());
        context.htmlEditor.setValue(`<!doctype html>\n${specToHtml(parsed, 0)}\n`);
        if (jsonStatusEl) jsonStatusEl.textContent = "Valid JSON";
        if (htmlStatusEl) htmlStatusEl.textContent = "Updated";
    } catch (err) {
        if (jsonStatusEl) jsonStatusEl.textContent = err.message;
    }
};

export default {
    setContext,
    convertAction
};
