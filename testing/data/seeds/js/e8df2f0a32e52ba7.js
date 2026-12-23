function runtest(max) {
  var that = new Object();
  that["function" + (max - 1)]();
}
function f(max) {
  try {
    runtest(30);
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
