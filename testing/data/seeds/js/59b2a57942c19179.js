const smi_max = 0x3fffffff;

let o = { x : 29 }
o.x = 17;

function foo(c, n) {
  let phi1 = smi_max - 3;
  for (let i = 0; i < n; i++) {
    phi1++;
  }
  phi1 | 0; // Inserting CheckedSmiUntag.

  let phi2 = c ? phi1 : n;
  o.x = phi2;
}

__native_PrepareFunctionForOptimization(foo);
foo(true, 2);
foo(true, 2);

__native_OptimizeMaglevOnNextCall(foo);
foo(true, 2);

// Making {phi2} be a HeapObject.
foo(true, 10);
