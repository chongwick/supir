function foo(n) {
  let s = "a";
  for (let i = 0; i < n; i++) {
    s = "b";
  }
  let c = s + "x";
  return c + "0123456789abc";
}

__native_PrepareFunctionForOptimization(foo);
foo(2);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("bx0123456789abc", foo(2));
