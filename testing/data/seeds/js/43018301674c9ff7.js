function* g(x) {
  yield x+4;
}
__native_NeverOptimizeFunction(g);

function* f(x) {
  for (let i = 0; i < x; i++) {
    if (i % 2 == 0) {
      yield* g(i);
    } else {
      yield i * 13;
    }
  }
}

__native_PrepareFunctionForOptimization(f);
let gen = f(4);
assertEquals(4, gen.next().value);
assertEquals(13, gen.next().value);
assertEquals(6, gen.next().value);
assertEquals(39, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(f);
gen = f(4);
assertEquals(4, gen.next().value);
assertEquals(13, gen.next().value);
assertEquals(6, gen.next().value);
assertEquals(39, gen.next().value);
assertEquals(undefined, gen.next().value);
