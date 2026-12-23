function assert(cond, message) {
    if (!cond)
        throw new Error("Assertion failed: " + message);
}

async function* genConsumer() {
    yield 10;
    yield 20;
    yield 30;
}

function customIterable() {
    let i = 0;
    return {
        [Symbol.asyncIterator]() {
            return {
                next() {
                    return Promise.resolve(i < 3 ? { value: (++i) * 100, done: false } : { value: undefined, done: true });
                }
            };
        }
    };
}

let done = false;
let error = null;

async function main() {
    let total = 0;
    for (let k = 0; k < testLoopCount; k++) {
        for await (const x of genConsumer())
            total += x;
        for await (const x of customIterable())
            total += x;
    }
    // Each outer iteration: genConsumer sums 60, customIterable sums 600 -> 660.
    assert(total === testLoopCount * 660, "total was " + total);
}

main().then(() => { done = true; }, (e) => { error = e; });

drainMicrotasks();

if (error)
    throw error;
assert(done, "async main() did not complete");
