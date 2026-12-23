function* foo(x) {
  yield 5;
  yield 7;
  if (x) {
    yield 9;
  }
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo(true);
assertEquals(5, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(9, gen.next().value);
assertEquals(undefined, gen.next().value);

gen = foo(false);
assertEquals(5, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(undefined, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo(true);
assertEquals(5, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(9, gen.next().value);
assertEquals(undefined, gen.next().value);

gen = foo(false);
assertEquals(5, gen.next().value);
assertEquals(7, gen.next().value);
assertEquals(undefined, gen.next().value);
assertEquals(undefined, gen.next().value);
