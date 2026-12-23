function f(x) {
  var xx = x * x;
  var xxstr = xx.toString();
  return xxstr.length;
};
__native_PrepareFunctionForOptimization(f);
function g(x) {
  var xxx = Math.sqrt(x) | 0;
  var xxxstr = xxx.toString();
  return xxxstr.length;
};
__native_PrepareFunctionForOptimization(g);
function k(x) {
  return x * x;
}

f(g(1));
f(g(2));
assertUnoptimized(f);
assertUnoptimized(g);

__native_DisableOptimizationFinalization();
__native_OptimizeFunctionOnNextCall(f, "concurrent");
__native_OptimizeFunctionOnNextCall(g, "concurrent");
f(g(3));

assertUnoptimized(f);
assertUnoptimized(g);
__native_FinalizeOptimization();
assertOptimized(f);
assertOptimized(g);
