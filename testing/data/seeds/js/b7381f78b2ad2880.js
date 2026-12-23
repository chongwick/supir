function change_o() {
  o = { y : 0, x : 1 };
}

var o = { x : 1 };

function f() {
  // It triggers a soft deoptimization.
  change_o();
  return o.x;
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
