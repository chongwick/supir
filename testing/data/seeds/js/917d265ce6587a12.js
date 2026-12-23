function* foo(x) {
  for (let i = 0; i < x; i++) {
    try {
      if (i % 2 == 0) {
        yield i + 17;
      }
    } catch (e) {
      yield i + 3;
    }
  }
  yield 42;
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo(4);
assertEquals(17, gen.next().value);
assertEquals(3, gen.throw().value);
assertEquals(19, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo(4);
assertEquals(17, gen.next().value);
assertEquals(3, gen.throw().value);
assertEquals(19, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(undefined, gen.next().value);
