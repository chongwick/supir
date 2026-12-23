function foo(a) {
  var x = 1.7976931348623157e+308;
  __v_11 = x + a;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
