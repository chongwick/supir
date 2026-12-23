function g(o) { return o.u; }

function create_shallow_obj(x) {
  var o = {u: x};
  return g(o);
}

__native_PrepareFunctionForOptimization(create_shallow_obj);
assertEquals(42, create_shallow_obj(42));
assertEquals(3.56, create_shallow_obj(3.56));
__native_OptimizeFunctionOnNextCall(create_shallow_obj);
assertEquals(42, create_shallow_obj(42));
assertEquals(3.56, create_shallow_obj(3.56));
