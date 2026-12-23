let glob = 0;

function* foo() {
  yield 11;
  try {
    yield 42;
    yield 15;
  } catch(e) {
  } finally {
    glob++;
  }
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo();
assertEquals(11, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(19, gen.return(19).value);
assertEquals(undefined, gen.next().value);
assertEquals(1, glob);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo();
assertEquals(11, gen.next().value);
assertEquals(42, gen.next().value);
assertEquals(19, gen.return(19).value);
assertEquals(undefined, gen.next().value);
assertEquals(2, glob);
