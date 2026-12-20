import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import { specToHtml } from "../../../../src/v3/specToHtml.js";

async function startFunc() {
    const res = await fetch("../../../../src/v3/document.json");
    const initialSpec = await res.json();

    const jsonEditor = new MonacoEditor({
        elementId: "jsonEditorId",
        language: "json",
        value: JSON.stringify(initialSpec, null, 2)
    });

    const htmlEditor = new MonacoEditor({
        elementId: "htmlEditorId",
        language: "html",
        value: `<!doctype html>\n${specToHtml(initialSpec, 0)}\n`,
        options: { readOnly: true }
    });

    await Promise.all([jsonEditor.initialize(), htmlEditor.initialize()]);
    addListeners({ jsonEditor, htmlEditor });
}

startFunc();
