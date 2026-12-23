function bar() {
  try { fail(); } catch(e) {};
}

function foo(c) {
  let v = 1;
  if (c == 1) {
    v = 2;
  }
  while (v < 10) {
    v += 2;
    bar();
  }
  return v;
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(10, foo(1));
assertEquals(11, foo(2));

__native_PrepareFunctionForOptimization(bar);
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(10, foo(1));
assertEquals(11, foo(2));
