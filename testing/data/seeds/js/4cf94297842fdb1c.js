function shouldBe(actual, expected) {
    if (!Object.is(actual, expected))
        throw new Error(`Bad value: ${actual}, expected: ${expected}`);
}

function f(s, n) {
    return s.substr(2, n);
}
noInline(f);

const s = "x".repeat(64);
for (let i = 0; i < testLoopCount; ++i) {
    const r = f(s, -2147483648);
    shouldBe(r.length, 0);
    shouldBe(r, "");
}

// Materializing a bounded substring from the (previously malformed) result must
// not expose any code units beyond the actual source extent.
const bad = f(s, -2147483648);
const copied = bad.substr(0, 80);
shouldBe(bad.length, 0);
shouldBe(copied.length, 0);
shouldBe(copied, "");
