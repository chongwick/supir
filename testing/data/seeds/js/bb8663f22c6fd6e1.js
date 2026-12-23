__native_NeverOptimizeFunction(h);
function h(x, d) {
  if (d == 2) { return f(x, d-1); }
  if (d == 1) {
    // Calling `f` with a string as input will trigger an eager deopt of `f`,
    // which will also trigger a lazy deopt of all instances `f` on the caller
    // stack.
    return f("str", d-1);
  }
  return x;
}

function g(x, d) {
  let tmp = x * 12;
  let v = h(x, d);
  return tmp + v;
}

function f(x, d) {
  let a = x + 2;
  return g(a, d);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(572, f(42, 0));
assertEquals(572, f(42, 0));

__native_OptimizeFunctionOnNextCall(f);
assertEquals(572, f(42, 0));
assertOptimized(f);
assertEquals("528552NaNstr2", f(42, 2));
assertUnoptimized(f);
