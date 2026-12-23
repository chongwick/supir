function foo(x) {
  var a = new Array(1);
  a[0] = x;
  return a;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals([1], foo(1));
assertEquals([1], foo(1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals([1], foo(1));
Object.prototype.__defineSetter__('0', function() {});
assertEquals([undefined], foo(1));
