const smi_max = 0x3fffffff;

let o = { x : 29 }
o.x = 17;

function foo(c, n) {
  let phi1 = c ? n + 1 : 42;
  phi1 | 0; // Inserting CheckedSmiUntag.

  let phi2 = c ? phi1 : 42;
  o.x = phi2;
}

__native_PrepareFunctionForOptimization(foo);
foo(true, 19);
foo(true, 19);

__native_OptimizeMaglevOnNextCall(foo);
foo(true, 19);
foo(true, smi_max);
