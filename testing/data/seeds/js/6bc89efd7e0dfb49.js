(()=> {
  function f(a, b, c) {
    return a.indexOf(b, c);
  };
  __native_PrepareFunctionForOptimization(f);
  f("abc", "de", 1);
  f("abc", "de", 1);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", "de", {});
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", "de", {});
  assertOptimized(f);
})();

(()=> {
  function f(a, b, c) {
    return a.indexOf(b, c);
  };
  __native_PrepareFunctionForOptimization(f);
  f("abc", "de", 1);
  f("abc", "de", 1);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {}, 1);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {}, 1);
  assertOptimized(f);
})();

(()=> {
  function f(a, b, c) {
    return a.substring(b, c);
  };
  __native_PrepareFunctionForOptimization(f);
  f("abcde", 1, 4);
  f("abcde", 1, 4);
  __native_OptimizeFunctionOnNextCall(f);
  f("abcde", 1, {});
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abcde", 1, {});
  assertOptimized(f);
})();

(()=> {
  function f(a, b, c) {
    return a.substring(b, c);
  };
  __native_PrepareFunctionForOptimization(f);
  f("abcde", 1, 4);
  f("abcde", 1, 4);
  __native_OptimizeFunctionOnNextCall(f);
  f("abcde", {}, 4);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abcde", {}, 4);
  assertOptimized(f);
})();
