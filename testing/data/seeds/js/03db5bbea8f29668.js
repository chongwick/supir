function foo(a, c) {
  let int32 = a + 1; // Int32 representation
  let ta = new Uint8Array(100);
  let int32_phi = c ? int32 : 42; // Int32 phi
  let len = ta.length; // IntPtr representation
  // Int32 phi and an IntPtr flowing to the same phi; we need to
  // ensure the Int32 phi will be tagged at this point.
  let phi = c ? int32_phi : len;
  return phi + 2;
}

__native_PrepareFunctionForOptimization(foo);

foo(100, true);
foo(100, false);

__native_OptimizeMaglevOnNextCall(foo);

foo(100, true);
