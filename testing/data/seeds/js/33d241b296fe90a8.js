(function() {
function foo() {
  var a = new Array(2);
  a[1] = 1.5;
  return a;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo()[0]);
assertEquals(undefined, foo()[0]);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo()[0]);
})();

(function() {
function foo() {
  var a = Array(2);
  a[1] = 1.5;
  return a;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo()[0]);
assertEquals(undefined, foo()[0]);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo()[0]);
})();
