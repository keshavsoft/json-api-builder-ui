import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

async function startFunc() {
    const channel = new BroadcastChannel("json-api-builder-ui");
    const res = await fetch("../../../json/index.json");
    const bundle = await res.json();

    const jsonEditor = new MonacoEditor({
        elementId: "jsonEditorId",
        language: "json",
        value: JSON.stringify(bundle.document, null, 2)
    });

    await jsonEditor.initialize();
    addListeners({ jsonEditor, channel });

    channel.addEventListener("message", (event) => {
        if (event.data?.type === "REQUEST_SPEC") {
            actions.sendSpecAction();
        }
    });

    actions.sendSpecAction();
}

startFunc();
