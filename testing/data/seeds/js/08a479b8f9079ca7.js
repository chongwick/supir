function assert(b, msg) {
    if (!b)
        throw new Error("FAIL: " + msg);
}
noInline(assert);

const fullSizes = [4, 16, 64];

function buildMap(n) {
    const m = new Map();
    for (let i = 0; i < n; ++i)
        m.set(i, i * 2);
    return m;
}

function buildSet(n) {
    const s = new Set();
    for (let i = 0; i < n; ++i)
        s.add(i);
    return s;
}

function drainMap(m) {
    const it = m[Symbol.iterator]();
    let count = 0;
    let sumK = 0;
    let sumV = 0;
    while (true) {
        const { value, done } = it.next();
        if (done) {
            assert(value === undefined, "done iterator value");
            break;
        }
        sumK += value[0];
        sumV += value[1];
        ++count;
    }
    // One additional next() after done must keep returning done with no error.
    const after = it.next();
    assert(after.done === true, "post-done iterator");
    return [count, sumK, sumV];
}
noInline(drainMap);

function drainSet(s) {
    const it = s[Symbol.iterator]();
    let count = 0;
    let sum = 0;
    while (true) {
        const { value, done } = it.next();
        if (done) {
            assert(value === undefined, "done iterator value");
            break;
        }
        sum += value;
        ++count;
    }
    const after = it.next();
    assert(after.done === true, "post-done iterator");
    return [count, sum];
}
noInline(drainSet);

for (const n of fullSizes) {
    const map = buildMap(n);
    const set = buildSet(n);

    const expectedSumK = (n * (n - 1)) / 2;
    const expectedSumV = expectedSumK * 2;
    const expectedSetSum = expectedSumK;

    for (let i = 0; i < testLoopCount; ++i) {
        const [c, sk, sv] = drainMap(map);
        assert(c === n, "map count " + n);
        assert(sk === expectedSumK, "map sumK " + n);
        assert(sv === expectedSumV, "map sumV " + n);

        const [sc, ss] = drainSet(set);
        assert(sc === n, "set count " + n);
        assert(ss === expectedSetSum, "set sum " + n);
    }
}
