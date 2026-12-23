function f(a, b) {
  return b + a.x++;
};
__native_PrepareFunctionForOptimization(f);
var o = {};
o.__defineGetter__('x', function() {
  return 1;
});
assertEquals(4, f(o, 3));
assertEquals(4, f(o, 3));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(4, f(o, 3));
