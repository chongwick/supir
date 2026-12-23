function* g(level = 0) {
  if (level > 20) return;
  for (let x of [1, 2]) {
    yield x;
    yield* g(level + 1);
  }
}

__native_PrepareFunctionForOptimization(g);
let gen = g();
gen.next();
gen.next();
__native_OptimizeFunctionOnNextCall(g);
gen.next();
