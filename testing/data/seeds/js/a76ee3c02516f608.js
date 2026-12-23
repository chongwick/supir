function f1() {
  try {
    return function (a, b) {
      return a + b;
    };
  } catch (e) {}
}
function f2(a, b,) {
  return f1()(a, b);
}

__native_PrepareFunctionForOptimization(f2);
f2();
f2();
__native_OptimizeMaglevOnNextCall(f2);
f2();
