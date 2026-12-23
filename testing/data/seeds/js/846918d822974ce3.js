v = { symbol: Symbol() };
function f() {
  for (var i = 0; i < 1; ++i) {
    try { v.symbol(); } catch (e) {}
  }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
