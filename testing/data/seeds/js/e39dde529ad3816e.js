function f(a) {
  let x = -1n;
  if (!a) {
    x = a;
  }
  x|0;
}

__native_PrepareFunctionForOptimization(f);
f(false);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(true), TypeError);
