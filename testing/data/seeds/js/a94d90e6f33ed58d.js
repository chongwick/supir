function many_hoist(o, index) {
  return o[index + 33554427];
};
__native_PrepareFunctionForOptimization(many_hoist);
var obj = {};
many_hoist(obj, 0);
__native_OptimizeFunctionOnNextCall(many_hoist);
many_hoist(obj, 5);

function constant_too_large(o, index) {
  return o[index + 1033554433];
};
__native_PrepareFunctionForOptimization(constant_too_large);
constant_too_large(obj, 0);
__native_OptimizeFunctionOnNextCall(constant_too_large);
constant_too_large(obj, 5);
