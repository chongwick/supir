function make_obj(x) {
  return { 0 : x };
};

__native_PrepareFunctionForOptimization(make_obj);
assertEquals({0:42}, make_obj(42));
assertEquals({0:42}, make_obj(42));
__native_OptimizeFunctionOnNextCall(make_obj);
assertEquals({0:42}, make_obj(42));
assertOptimized(make_obj);
