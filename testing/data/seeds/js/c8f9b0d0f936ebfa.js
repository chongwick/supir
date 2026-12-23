var a = {
  compare_null: function(x) {
    return null != x;
  },
  kaboom: function() {}
};

function crash(x) {
  var b = a;
  b.compare_null(x) && b.kaboom();
  return "ok";
};
__native_PrepareFunctionForOptimization(crash);
assertEquals("ok", crash(null));
assertEquals("ok", crash(null));
__native_OptimizeFunctionOnNextCall(crash);
// Used to throw: "TypeError: Cannot call method 'kaboom' of undefined".
assertEquals("ok", crash(1));
