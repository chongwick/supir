function to_name() {
  var o = {
    [Symbol.toPrimitive]() {}
  };
  return o;
}

__native_PrepareFunctionForOptimization(to_name);
let o = to_name();
assertEquals(o, to_name());
__native_OptimizeFunctionOnNextCall(to_name);
assertEquals(o, to_name());
assertOptimized(to_name);
