function f(g) {
    const b = !g;
    let v = b;
    for (; v < 100; v = v + 100)
        b.x = 1;
    return v;
}

for (let i = 0; i < 2000; i++) {
    const result = f(f);
    if (result !== 100)
        throw new Error(`bad result at iteration ${i}: ${result}`);
}
