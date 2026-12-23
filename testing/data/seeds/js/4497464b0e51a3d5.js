function* g(x) {
  yield x+4;
}
__native_NeverOptimizeFunction(g);

function* f(x) {
  yield* g(x);
  yield* g(5);
}

__native_PrepareFunctionForOptimization(f);
let gen = f(4);
assertEquals(8, gen.next().value);
assertEquals(9, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(f);
gen = f(4);
assertEquals(8, gen.next().value);
assertEquals(9, gen.next().value);
assertEquals(undefined, gen.next().value);
