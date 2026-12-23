function foo(a) {
  (a++).constructor;
}
__native_PrepareFunctionForOptimization(foo);

let bi = -536870912n;
foo(bi);
__native_OptimizeFunctionOnNextCall(foo);
foo(bi);

assertOptimized(foo);
