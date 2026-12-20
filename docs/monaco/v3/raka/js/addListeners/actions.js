let context = { jsonEditor: null, channel: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const sendSpecAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    const channelStatusEl = document.getElementById("channelStatusId");

    try {
        const spec = JSON.parse(context.jsonEditor.getValue());
        const time = new Date().toLocaleTimeString();
        context.channel.postMessage({ type: "SPEC_UPDATED", spec, time });
        if (jsonStatusEl) jsonStatusEl.textContent = "Valid JSON";
        if (channelStatusEl) channelStatusEl.textContent = `Sent at ${time}`;
    } catch (err) {
        if (jsonStatusEl) jsonStatusEl.textContent = err.message;
    }
};

export default {
    setContext,
    sendSpecAction
};
