(function() {
function foo() {
  const x = 1e-1;
  return Object.is(-0, x * -1e-308);
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo());
assertFalse(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
})();

(function() {
function foo(x) {
  return Object.is(-0, x * -1e-308);
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(1e-1));
assertFalse(foo(1e-1));
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo(1e-1));
})();

(function() {
function foo(x) {
  return Object.is(-0, x);
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(1e-1 * -1e-308));
assertFalse(foo(1e-1 * -1e-308));
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo(1e-1 * -1e-308));
})();
