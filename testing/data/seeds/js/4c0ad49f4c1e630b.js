function g(a, b, c) {
  return a + b + c;
}

function f() {
  return g(1, (__native__DeoptimizeNow(), 2), 3);
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(6, f());
