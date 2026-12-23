(function() {
function foo(x) {
  return Math.abs(Math.min(+x, 0));
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
})();

(function() {
function foo(x) {
  return Math.abs(Math.min(-x, 0));
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
})();

(function() {
function foo(x) {
  return Math.abs(Math.max(0, +x));
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
})();

(function() {
function foo(x) {
  return Math.abs(Math.max(0, -x));
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
})();
