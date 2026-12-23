const p = Object.defineProperty(Promise.resolve(), 'then', {
  value() {
    return 0;
  }
});

(function() {
function foo() {
  return p.catch().catch();
};
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, TypeError);
assertThrows(foo, TypeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
})();

(function() {
function foo() {
  return p.finally().finally();
};
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, TypeError);
assertThrows(foo, TypeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
})();
