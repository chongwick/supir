function bar(c) {
  let non_smi_int32 = 0x7ffffff1;
  return c ? non_smi_int32 : 42;
}

function foo(o, c) {
  let phi = bar(c);
  let v = phi & 1; // Int32 use
  o.x = phi; // Should store a Smi!
  return v;
}

let o = { x : 42 };
o.x = 17; // making non-const, but still Smi.

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(o, false);
foo(o, false);

__native_OptimizeFunctionOnNextCall(foo);
foo(o, false);
foo(o, true);
