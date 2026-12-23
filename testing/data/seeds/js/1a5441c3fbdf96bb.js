function load_global_inside_typeof() {
  return typeof o;
}

this.__defineGetter__("o", function() { return 42; });

__native_PrepareFunctionForOptimization(load_global_inside_typeof);
assertEquals("number", load_global_inside_typeof());
__native_OptimizeFunctionOnNextCall(load_global_inside_typeof);
assertEquals("number", load_global_inside_typeof());
assertOptimized(load_global_inside_typeof);
