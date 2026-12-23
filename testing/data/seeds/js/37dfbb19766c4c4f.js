(()=> {
  function f(a) {
    return Math.abs(a);
  }
  __native_PrepareFunctionForOptimization(f);
  f(1);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  assertOptimized(f);
})();

(()=> {
  function f(a) {
    return Math.min(1,a);
  }
  __native_PrepareFunctionForOptimization(f);
  f(1);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  assertOptimized(f);
})();

(()=> {
  function f(a) {
    return Math.pow(a,10);
  }
  __native_PrepareFunctionForOptimization(f);
  f(1);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  assertOptimized(f);
})();

(()=> {
  function f(a) {
    return Math.clz32(a);
  }
  __native_PrepareFunctionForOptimization(f);
  f(1);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  assertOptimized(f);
})();

(()=> {
  function f(a) {
    return Math.imul(a, 10);
  }
  __native_PrepareFunctionForOptimization(f);
  f(1);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("100");
  assertOptimized(f);
})();
