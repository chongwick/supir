function foo() {
  global = "";
  global = global + "bar";
  return global;
};

__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), "bar");
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(), "bar");
