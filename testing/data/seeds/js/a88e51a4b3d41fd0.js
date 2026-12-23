function* foo(n) {
  let f64 = 3.45;
  let i32 = 17;
  for (let i = 0; i < n; i++) {
    f64 += 4.45;
    i32 += 4;
    if (i % 2 == 0) {
      yield i;
    }
  }
  yield f64;
  yield i32;
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo(4);
assertEquals(0, gen.next().value);
assertEquals(2, gen.next().value);
assertEquals(21.25, gen.next().value);
assertEquals(33, gen.next().value);
assertEquals(undefined, gen.next().value);

__native_OptimizeFunctionOnNextCall(foo);
gen = foo(4);
assertEquals(0, gen.next().value);
assertEquals(2, gen.next().value);
assertEquals(21.25, gen.next().value);
assertEquals(33, gen.next().value);
assertEquals(undefined, gen.next().value);
