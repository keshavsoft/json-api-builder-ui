import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

async function startFunc() {
    const channel = new BroadcastChannel("json-api-builder-ui");
    const previewFrame = document.getElementById("previewFrameId");
    const channelStatusEl = document.getElementById("channelStatusId");

    const htmlEditor = new MonacoEditor({
        elementId: "htmlEditorId",
        language: "html",
        value: "",
        options: { readOnly: true }
    });

    await htmlEditor.initialize();
    addListeners({ htmlEditor, previewFrame, channel });

    const res = await fetch("../../../json/index.json");
    const bundle = await res.json();
    actions.renderSpec(bundle.document, "Loaded docs/json/index.json");

    channel.addEventListener("message", (event) => {
        if (event.data?.type === "SPEC_UPDATED" && event.data.spec) {
            const time = event.data.time || new Date().toLocaleTimeString();
            actions.renderSpec(event.data.spec, `Received from Raka (${time})`);
            if (channelStatusEl) channelStatusEl.textContent = `Last update: ${time}`;
        }
    });

    actions.requestSpecAction();
}

startFunc();
