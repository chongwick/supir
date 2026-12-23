function foo(__v_56, v) {
  var bla = {
    x: v,
    __proto__: __v_56
  };
  bla.x;
}
__native_PrepareFunctionForOptimization(foo);
(function() {
  foo(arguments, 0);
})();
(function() {
  foo(arguments, 0);
  // Deprecate bla's map.
  foo(arguments, NaN);
})();
// Optimize function with deprecated map in IC
__native_OptimizeFunctionOnNextCall(foo);
foo();
