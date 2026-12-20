import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";

async function startFunc() {
    const res = await fetch("../../json/index.json");
    const bundle = await res.json();
    const initialSpec = bundle.document;
    const initialHtml = window.ks.jsonApiBuilder.ui.toDocumentHtml(initialSpec);

    const previewFrame = document.getElementById("previewFrameId");

    const jsonEditor = new MonacoEditor({
        elementId: "jsonEditorId",
        language: "json",
        value: JSON.stringify(initialSpec, null, 2)
    });

    const htmlEditor = new MonacoEditor({
        elementId: "htmlEditorId",
        language: "html",
        value: initialHtml,
        options: { readOnly: true }
    });

    await Promise.all([jsonEditor.initialize(), htmlEditor.initialize()]);
    if (previewFrame) {
        previewFrame.srcdoc = initialHtml;
    }

    addListeners({ jsonEditor, htmlEditor, previewFrame });
}

startFunc();
