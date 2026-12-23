function f(a, b) {
  var x = {a: a};
  switch (b) { case 'string': }
  var y = {b: b};
  return y;
};
__native_PrepareFunctionForOptimization(f);
f("a", "b");
f("a", "b");
__native_OptimizeFunctionOnNextCall(f);
f("a", "b");
__native_SetAllocationTimeout(100, 0);
var killer = f("bang", "bo" + "om");
assertEquals("boom", killer.b);
