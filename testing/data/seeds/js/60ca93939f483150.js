function* foo() {
  try {
    yield 42;
    for (;;) {
      if (true) {
      } else {
        yield;
      }
    }
  } catch(e) {
    yield 17;
  }
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo();
assertEquals(42, gen.next().value);
assertEquals(17, gen.throw().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo();
assertEquals(42, gen.next().value);
assertEquals(17, gen.throw().value);
assertEquals(undefined, gen.next().value);
