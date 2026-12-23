function id(x) {
  return x;
}
__native_PrepareFunctionForOptimization(id);
__native_DisableEagerInlining(id);

function getId() {
  return id;
}
__native_PrepareFunctionForOptimization(getId);
__native_DisableEagerInlining(getId);

function f(n, trigger, alt) {
  let acc = {x: 10};
  let held;
  for (let i = 0;; i++) {
    __native_AssertPeeled();
    const g = alt === null ? getId() : alt;
    held = g(acc);
    if (i >= n) break;
    acc = {x: i + 1};
  }
  if (trigger) return held.x;
}

function outer(n, trigger) {
  return f(n, trigger, null);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(outer);
for (const alt of [x => x, x => x, x => x, x => x, x => x]) {
  f(2, false, alt);
}
id({x: 0});
getId();
outer(2, false);

__native_OptimizeFunctionOnNextCall(outer);
assertEquals(undefined, outer(0, false));
assertEquals(10, outer(0, true));
assertEquals(2, outer(2, true));
