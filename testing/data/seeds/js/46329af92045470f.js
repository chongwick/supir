function bad_func(o, a) {
  for (var i = 0; i < 1; ++i) {
    o.prop = 0;
    var x = a[0];
  }
};
__native_PrepareFunctionForOptimization(bad_func);
o = new Object();
a = {};
a[0] = 1;
bad_func(o, a);

o = new Object();
bad_func(o, a);

// Optimize. Before the fix, the elements-load and subsequent fixed-array-length
// were hoisted above the map check. This is invalid since not all types
// necessarily have elements.
__native_OptimizeFunctionOnNextCall(bad_func);
bad_func(o, "");
