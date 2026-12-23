function load_global() {
  return o;
}

this.__defineGetter__("o", function() { return 42; });

__native_PrepareFunctionForOptimization(load_global);
assertEquals(o, load_global());
__native_OptimizeFunctionOnNextCall(load_global);
assertEquals(o, load_global());
assertOptimized(load_global);
