function bar() {}
__native_NeverOptimizeFunction(bar);

function foo(param) {
  // The value of `o.x` only becomes a known constant late in the pipeline.
  const o = {x: {}};
  o.x = 1;
  bar();
  const raw = o.x | 0;
  const b = BigInt(raw);

  let v = b;
  let res = 0n;
  for (let i = 0; i < 2; i++) {
    // Store and reload `v` through an object so the loaded value is wrapped
    // in a TypeGuard.
    const holder = {p: {}};
    holder.p = v;
    const tg = holder.p;
    res = BigInt.asIntN(64, tg);

    // This condition folds away, so the loop phi for `v` collapses to `b`.
    const o2 = {flag: {}};
    o2.flag = 1;
    v = (o2.flag === 1) ? b : param;
  }
  return res;
}

__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 5; i++) {
  assertEquals(1n, foo(1n));
}
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1n, foo(1n));
