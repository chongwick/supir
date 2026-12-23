function make_obj() {
  const a = {};
  return {__proto__: [], p1: a};
}

__native_PrepareFunctionForOptimization(make_obj);
for (var i = 0; i < 10; i++) make_obj();
let expected = make_obj();
__native_OptimizeFunctionOnNextCall(make_obj);
assertEquals(expected, make_obj());
assertOptimized(make_obj);
