function f(apply) {
  var value = 23;
  apply(function bogeyman() { value = 42 });
  return value;
}
__native_PrepareFunctionForOptimization(f);
function apply(fun) { fun() }
assertEquals(42, f(apply));
assertEquals(42, f(apply));
__native_NeverOptimizeFunction(apply);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f(apply));
