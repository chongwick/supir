function* foo() {
  try {
    yield 42;
  } catch (e) {
    return 14;
  }
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo();
assertEquals(42, gen.next().value);
assertEquals(14, gen.throw().value);
assertEquals(25, gen.return(25).value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo();
assertEquals(42, gen.next().value);
assertEquals(14, gen.throw().value);
assertEquals(25, gen.return(25).value);
assertEquals(undefined, gen.next().value);
