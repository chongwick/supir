function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error("bad value: " + actual + " (expected " + expected + ")");
}

// Replaced before any warmup, so the realm's watchpoint is already invalid by the time anything is
// compiled. It yields exactly one value, so a result of any other length means the butterfly was
// copied instead.
Array.prototype[Symbol.iterator] = function () {
    let done = false;
    return {
        next() {
            if (done)
                return { done: true, value: undefined };
            done = true;
            return { done: false, value: 42 };
        }
    };
};

function spreadRest(...rest) {
    return [...rest];
}
noInline(spreadRest);

for (let i = 0; i < testLoopCount; ++i) {
    const result = spreadRest(1, 2, 3);
    shouldBe(result.length, 1);
    shouldBe(result[0], 42);
}

function spreadLiteral() {
    return [...[1, 2, 3]];
}
noInline(spreadLiteral);

for (let i = 0; i < testLoopCount; ++i) {
    const result = spreadLiteral();
    shouldBe(result.length, 1);
    shouldBe(result[0], 42);
}
