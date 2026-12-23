(function() {
function foo() {
  return Infinity / Math.max(-0, +0);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(+Infinity, foo());
assertEquals(+Infinity, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(+Infinity, foo());
})();

(function() {
function foo() {
  return Infinity / Math.max(+0, -0);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(+Infinity, foo());
assertEquals(+Infinity, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(+Infinity, foo());
})();

(function() {
function foo() {
  return Infinity / Math.min(-0, +0);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-Infinity, foo());
assertEquals(-Infinity, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-Infinity, foo());
})();

(function() {
function foo() {
  return Infinity / Math.min(+0, -0);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-Infinity, foo());
assertEquals(-Infinity, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-Infinity, foo());
})();
