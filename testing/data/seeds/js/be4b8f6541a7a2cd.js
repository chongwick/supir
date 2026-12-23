function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error("bad value: " + actual + " (expected " + expected + ")");
}

const customPrototype = {
    [Symbol.iterator]() {
        let done = false;
        return {
            next() {
                if (done)
                    return { done: true, value: undefined };
                done = true;
                return { done: false, value: 99 };
            }
        };
    }
};

function spreadWithReplacedPrototype(replace) {
    const rest = [1, 2, 3];
    if (replace)
        Object.setPrototypeOf(rest, customPrototype);
    return [...rest];
}
noInline(spreadWithReplacedPrototype);

for (let i = 0; i < testLoopCount; ++i)
    shouldBe(spreadWithReplacedPrototype(false).length, 3);

const spread = spreadWithReplacedPrototype(true);
shouldBe(spread.length, 1);
shouldBe(spread[0], 99);

// The same operand reached through varargs forwarding rather than an array literal, which is what
// ArgumentsEliminationPhase would try to eliminate outright. Eliminating the Spread here would skip
// the protocol entirely, so the phase has to decline as well.
function count(...args) {
    return args.length;
}

function forwardWithReplacedPrototype(replace, ...rest) {
    if (replace)
        rest.__proto__ = customPrototype;
    return count(...rest);
}
noInline(forwardWithReplacedPrototype);

for (let i = 0; i < testLoopCount; ++i)
    shouldBe(forwardWithReplacedPrototype(false, 1, 2, 3), 3);

shouldBe(forwardWithReplacedPrototype(true, 1, 2, 3), 1);
