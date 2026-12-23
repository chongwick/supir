function* g(x) {
  yield x+4;
}
__native_NeverOptimizeFunction(g);

function* f(x) {
  for (let i = 0; i < x; i++) {
    yield* g(i);
  }
}

__native_PrepareFunctionForOptimization(f);
let gen = f(4);
assertEquals(4, gen.next().value);
assertEquals(5, gen.next().value);
assertEquals(6, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(f);
gen = f(4);
assertEquals(4, gen.next().value);
assertEquals(5, gen.next().value);
assertEquals(6, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(undefined, gen.next().value);
