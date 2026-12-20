let context = { htmlEditor: null, previewFrame: null, channel: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const renderSpec = (spec, label = "Updated") => {
    const htmlStatusEl = document.getElementById("htmlStatusId");
    const previewStatusEl = document.getElementById("previewStatusId");
    const html = window.ks.jsonApiBuilder.ui.toDocumentHtml(spec);

    context.htmlEditor.setValue(html);
    if (context.previewFrame) {
        context.previewFrame.srcdoc = html;
    }
    if (htmlStatusEl) htmlStatusEl.textContent = label;
    if (previewStatusEl) previewStatusEl.textContent = `Rendered (${html.split("\n").length} lines)`;
};

const requestSpecAction = () => {
    const channelStatusEl = document.getElementById("channelStatusId");
    context.channel.postMessage({ type: "REQUEST_SPEC", time: new Date().toLocaleTimeString() });
    if (channelStatusEl) channelStatusEl.textContent = "Requested spec from Raka...";
};

const copyHtmlAction = async () => {
    const htmlStatusEl = document.getElementById("htmlStatusId");
    try {
        await navigator.clipboard.writeText(context.htmlEditor.getValue());
        if (htmlStatusEl) htmlStatusEl.textContent = "Copied HTML";
    } catch {
        if (htmlStatusEl) htmlStatusEl.textContent = "Copy failed";
    }
};

export default {
    setContext,
    renderSpec,
    requestSpecAction,
    copyHtmlAction
};
