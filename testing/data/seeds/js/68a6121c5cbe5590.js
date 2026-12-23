(()=> {
  function f(a, b, c) {
    return String.prototype.indexOf.call(a, b, c);
  }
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
    return String.prototype.indexOf.apply(a, [b, c]);
  }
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
    return Reflect.apply(String.prototype.indexOf, a, [b, c]);
  }
  __native_PrepareFunctionForOptimization(f);
  f("abc", "de", 1);
  f("abc", "de", 1);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f({}, "de", 1);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f({}, "de", 1);
  assertOptimized(f);
})();

(()=> {
  function f(a, b) {
    return String.fromCharCode.call(a, b);
  }
  __native_PrepareFunctionForOptimization(f);
  f("abc", 1);
  f("abc", 1);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {});
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f({}, {});
  assertOptimized(f);
})();

(()=> {
  function f(a, b) {
    return String.fromCharCode.apply(undefined, [b, {}]);
  }
  __native_PrepareFunctionForOptimization(f);
  f("abc", 1);
  f("abc", 1);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {});
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {});
  assertOptimized(f);
})();


(()=> {
  function f(a, b) {
    return Reflect.apply(String.fromCharCode, a, [b, {}]);
  }
  __native_PrepareFunctionForOptimization(f);
  f("abc", 1);
  f("abc", 1);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {});
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f("abc", {});
  assertOptimized(f);
})();
