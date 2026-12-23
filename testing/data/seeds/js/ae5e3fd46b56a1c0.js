function make_phi(c, vtrue, vfalse) {
  return c ? vtrue : vfalse;
}

let o = { x : "abc"};
let H0 = __native_AllocateHeapNumberWithValue(42);
let H1 = __native_AllocateHeapNumberWithValue(27);

function foo(c) {
  let phi1 = make_phi(c, H0, H1);
  phi1 + 2;
  let phi2 = make_phi(c, "abc", phi1);
  o.x = phi2;
}

__native_PrepareFunctionForOptimization(make_phi);
__native_PrepareFunctionForOptimization(foo);
foo(true);

__native_OptimizeFunctionOnNextCall(foo);
foo(false);
