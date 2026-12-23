(function() {
  function clone(o) {
    return {...o, __proto__: null};
  }

  assertNull(Object.getPrototypeOf(clone({})));
  assertNull(Object.getPrototypeOf(clone({})));
  assertNull(Object.getPrototypeOf(clone({})));
  assertNull(Object.getPrototypeOf(clone({})));
  __native_PrepareFunctionForOptimization(clone);
  assertNull(Object.getPrototypeOf(clone({})));
  assertNull(Object.getPrototypeOf(clone({})));
  __native_OptimizeFunctionOnNextCall(clone);
  assertNull(Object.getPrototypeOf(clone({})));
})();
