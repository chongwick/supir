function foo(v) {
  let a = 0;
  let b = 0;
  for (let i = 0; i < 10; i++) {
    a += b;
    b = v[i];
  }
  return b;
}

let values = [0, 0, 0, 0, 0, 0, 0, 0, 8.8,,];
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(new Int8Array()));
assertEquals(undefined, foo(values));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(undefined, foo(values));
