function foo(a) {
  return a.at(1);
}
__native_PrepareFunctionForOptimization(foo);
foo([1, 2, 3,,4]);

__native_OptimizeFunctionOnNextCall(foo);
foo([1, 2, 3,,4]);

Array.prototype[1] = 3333;
assertEquals(foo([1,, 3,, 4]), 3333);
