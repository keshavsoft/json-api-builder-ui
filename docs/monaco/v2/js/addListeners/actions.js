let context = { jsonEditor: null, htmlEditor: null, previewFrame: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const convertAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    const htmlStatusEl = document.getElementById("htmlStatusId");
    const previewStatusEl = document.getElementById("previewStatusId");

    try {
        const parsed = JSON.parse(context.jsonEditor.getValue());
        const html = window.ks.jsonApiBuilder.ui.toDocumentHtml(parsed);
        context.htmlEditor.setValue(html);
        if (context.previewFrame) {
            context.previewFrame.srcdoc = html;
        }
        if (jsonStatusEl) jsonStatusEl.textContent = "Valid JSON";
        if (htmlStatusEl) htmlStatusEl.textContent = "Updated";
        if (previewStatusEl) previewStatusEl.textContent = "Rendered";
    } catch (err) {
        if (jsonStatusEl) jsonStatusEl.textContent = err.message;
    }
};

export default {
    setContext,
    convertAction
};
