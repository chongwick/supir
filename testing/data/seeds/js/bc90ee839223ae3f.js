function create_obj_lit(v) {
  return { 1024 : v } ;
}

__native_PrepareFunctionForOptimization(create_obj_lit);
assertEquals({ 1024 : 42 }, create_obj_lit(42));
assertEquals({ 1024 : 42 }, create_obj_lit(42));
__native_OptimizeFunctionOnNextCall(create_obj_lit);
assertEquals({ 1024 : 42 }, create_obj_lit(42));
assertOptimized(create_obj_lit);
