function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error("bad value: " + actual + " (expected " + expected + ")");
}

const realmB = createGlobalObject();
realmB.eval(`
    const theArray = [1.1, 2.2, 3.3];
    globalThis.innerB = function () { return theArray; };
`);
globalThis.innerB = realmB.innerB;

// Patched before warmup, so realm B's watchpoint is already invalid while realm A's stays valid.
// A reused one-shot iterator rather than a generator, to keep the warmup loop cheap.
let yielded = false;
const oneShot = {
    next() {
        if (yielded)
            return { done: true, value: undefined };
        yielded = true;
        return { done: false, value: 42 };
    }
};
realmB.Array.prototype[Symbol.iterator] = function () {
    yielded = false;
    return oneShot;
};

// Reading from arr first proves it an object, so CFA proves the branch taken and
// CFGSimplification merges the blocks - which is what lets LocalCSE forward the [...a] operand from
// a GetLocal to the realm-B JSConstant, after FixupPhase has already armed realm A.
function spreadIt(arr) {
    const x = arr[0];
    const a = innerB();
    if (arr) {
        const t = [...a];
        return t.length + x * 0.0;
    }
    return -1;
}
noInline(spreadIt);

function makeDoubleArray() {
    const a = [];
    a.push(1.1);
    a.push(2.2);
    a.push(3.3);
    return a;
}
noInline(makeDoubleArray);

const warm = makeDoubleArray();
for (let i = 0; i < testLoopCount; ++i)
    spreadIt(warm);

// The patched iterator yields exactly one value. Getting realm B's three butterfly elements back
// instead means the fast path ran against a realm whose iteration protocol was never watched.
shouldBe(spreadIt(warm), 1);
