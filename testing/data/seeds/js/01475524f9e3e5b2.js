var source = "return 1" + new Array(2048).join(' + a') + "";
eval("function g(a) {" + source + "}");

function f(a) {
  return g(a);
};
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
try {
  f(0);
} catch (e) {
}
