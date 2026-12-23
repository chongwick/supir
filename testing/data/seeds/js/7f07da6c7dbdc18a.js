function* foo(x) {
  for (let i = 0; i < x; i++) {
    yield i;
  }
  yield 42;
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo(4);
assertEquals(0, gen.next().value);
assertEquals(1, gen.next().value);
assertEquals(2, gen.next().value);
assertEquals(3, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo(4);
assertEquals(0, gen.next().value);
assertEquals(1, gen.next().value);
assertEquals(2, gen.next().value);
assertEquals(3, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(undefined, gen.next().value);
