function shouldBe(actual, expected, msg) {
    if (actual !== expected)
        throw new Error((msg || "") + " expected " + expected + " got " + actual);
}

function shouldThrow(fn, ctor, msg) {
    let threw = false;
    try {
        fn();
    } catch (e) {
        threw = true;
        if (!(e instanceof ctor))
            throw new Error((msg || "") + " wrong error type: " + e);
    }
    if (!threw)
        throw new Error((msg || "") + " expected throw");
}

// `descriptor` is a Phi merging a FinalObject literal and `undefined`.
function defineWithMaybeDescriptor(target, useObject, v) {
    const descriptor = useObject
        ? { value: v, writable: true, enumerable: true, configurable: true }
        : undefined;
    Object.defineProperty(target, "p", descriptor);
}
noInline(defineWithMaybeDescriptor);

for (let i = 0; i < testLoopCount; ++i) {
    if ((i & 3) === 0) {
        const o = {};
        shouldThrow(() => defineWithMaybeDescriptor(o, false, i), TypeError, "undefined descriptor");
        shouldBe("p" in o, false, "undefined descriptor did not define");
    } else {
        const o = {};
        defineWithMaybeDescriptor(o, true, i);
        shouldBe(o.p, i, "object descriptor value");
        const d = Object.getOwnPropertyDescriptor(o, "p");
        shouldBe(d.writable, true, "object descriptor writable");
        shouldBe(d.enumerable, true, "object descriptor enumerable");
        shouldBe(d.configurable, true, "object descriptor configurable");
    }
}

// Reproduction shaped like the original report: the descriptor merge happens
// deep inside a JSON.parse reviver so the crashing frame is reached through the
// LLInt->baseline->DFG tier-up path.
let tick = 0;

function pressure(n) {
    if ((n & 7) !== 0)
        return;

    let descriptor = (n % 3) === 0
        ? { value: n, writable: true, enumerable: true, configurable: true }
        : undefined;

    Object.defineProperty(this, "pressure", descriptor);
}

function reviver(key, value) {
    tick++;
    pressure(tick);
    return value;
}

for (let i = 0; i < testLoopCount; ++i) {
    try {
        JSON.parse("[0]", reviver);
    } catch {
    }
}
