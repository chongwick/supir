const rootAgents = 16;
const leafAgentsPerRoot = 32;
const durationMS = 40;

const leafSource = `
    let values = [];
    for (let i = 0; i < 50; i++)
        setTimeout(() => { values.push(i); }, i);
`;

const rootSource = `
    const start = $.agent.monotonicNow();
    for (let i = 0; i < ${leafAgentsPerRoot} && $.agent.monotonicNow() - start < ${durationMS}; i++)
        $.agent.start(${JSON.stringify(leafSource)});
`;

for (let i = 0; i < rootAgents; i++)
    $.agent.start(rootSource);
$.agent.sleep(durationMS);
