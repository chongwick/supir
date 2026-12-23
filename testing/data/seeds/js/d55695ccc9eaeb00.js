class C extends Array { };

function new_derived_obj() {
  new C();
}

__native_PrepareFunctionForOptimization(new_derived_obj);
let c = new_derived_obj();
__native_OptimizeFunctionOnNextCall(new_derived_obj);
assertEquals(c, new_derived_obj());
assertOptimized(new_derived_obj);
