function foo() {
  var o = {
    dbl: -2.9,
    boom: []
  };
  o.boom.push(42);
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
