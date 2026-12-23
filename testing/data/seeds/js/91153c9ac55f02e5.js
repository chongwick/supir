function add_double_property(o) {
  o.x = 1.1;
  return o;
}

__native_PrepareFunctionForOptimization(add_double_property);
assertEquals({x:1.1}, add_double_property({}));
assertEquals({x:1.1}, add_double_property({}));
__native_OptimizeFunctionOnNextCall(add_double_property);
assertEquals({x:1.1}, add_double_property({}));
assertOptimized(add_double_property);
