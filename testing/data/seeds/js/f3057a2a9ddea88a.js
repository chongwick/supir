function fun() {};
fun.prototype = 42;
new fun();
function f() {
  return fun.prototype;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(42, f());
assertEquals(42, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f());
