function foo(a) {
  return a.push(true);
};
__native_PrepareFunctionForOptimization(foo);
var a = [];
assertEquals(1, foo(a));
assertEquals(2, foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo(a));
