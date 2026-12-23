function f(...args) {
  let a = arguments;
  return args.length + a.length;
}
__native_PrepareFunctionForOptimization(f);
assertEquals(6, f(1, 2, 3));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(6, f(1, 2, 3));
