function foo() {
  var __v_10 = { x: 1 };
  var __v_11 = { y: 1 };
  for (var i = 0; i < 1; i = {}) {
    i += Math.abs(__v_10.x);
    i += Math.abs(__v_10.x);
    __v_10 = __v_11;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
