function foo() {
  for (var x in this) {}
  return x;
};

__native_PrepareFunctionForOptimization(foo);
let val = foo();
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(val, foo());
assertOptimized(foo);
