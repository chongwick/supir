function f(s, n) {
    let v2 = -1;
    while (n) {
        [, v2] = s;
        n--;
    }
    return v2;
}
noInline(f);

const s = new Set([10, 20, 30]);
for (let j = 0; j < testLoopCount; j++) {
    const result = f(s, 3);
    // Destructuring [, v2] = s takes the second element of the fresh iterator each time.
    if (result !== 20)
        throw new Error(`Bad result: ${result}`);
}

// The unbounded form from the bug report reaches the same hoisting path via loop OSR entry.
function g() {
    const v1 = new Set();
    let v2 = 0;
    let i = 0;
    while (8) {
        [, v2] = v1;
        if (++i >= testLoopCount)
            break;
    }
    return v2;
}
noInline(g);

if (g() !== undefined)
    throw new Error("Bad result from g");
