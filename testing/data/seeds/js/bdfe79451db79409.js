let o = { x : 42 };
o.x = "abc";

let h0 = __native_AllocateHeapNumberWithValue(42);
let h1 = __native_AllocateHeapNumberWithValue(27);

function foo(c) {
  let phi1 = c ? h0 : h1;
  phi1 + 2;
  let phi2 = c ? "abc" : phi1;
  o.x = phi2;
}

__native_PrepareFunctionForOptimization(foo);
foo(true);

__native_OptimizeMaglevOnNextCall(foo);
foo(true);

foo(false);
