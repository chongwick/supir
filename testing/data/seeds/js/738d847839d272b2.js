function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error(`bad value: expected ${expected} but got ${actual}`);
}

let log = [];
let iter;
let thenGets = 0;

Object.defineProperty(Object.prototype, "then", {
    get() {
        log.push("then:" + thenGets);
        if (thenGets++ === 0)
            iter.next();
        return undefined;
    },
    configurable: true,
});

async function* gen() {
    log.push("start");
    yield 1;
    log.push("resume");
    return 2;
}

let error = null;
let resolvedWith = null;

(async function main() {
    iter = gen();
    await iter.next();
    log.push("await-first");
    await 0;
    await 0;
    return 10;
})().then(result => { resolvedWith = result; }, e => { error = e; });

drainMicrotasks();

if (error)
    throw error;
shouldBe(log.join("|"), "start|then:0|resume|await-first|then:1");
shouldBe(resolvedWith, 10);
