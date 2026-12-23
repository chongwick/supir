function foo(x) {
  (x
      ? (!0 / 0)
         : x) | 0
}

__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(2);
__native_OptimizeFunctionOnNextCall(foo);
foo(3);
