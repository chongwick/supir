function foo() { return 1; }

function f(x, y) {
  var a = [0];
  if (x == 0) {
    __native_DeoptimizeFunction(f);
    return 1;
  }
  a[0] = __native_Call(f, null, x - 1);
  return x >> a[0];
}

__native_PrepareFunctionForOptimization(f);
f(42);
f(42);
assertEquals(42, f(42));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f(42));
