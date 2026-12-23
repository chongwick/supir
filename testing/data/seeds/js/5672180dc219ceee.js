let o = { x : 42 };
o.x = "abc"; // Making non-const and AnyTagged representation.

function store(v) {
  o.x = v;
}

function foo(b) {
  for (let phi = 0; phi < 10; phi) {
    if (b) {
      ~phi; // Smi feedback, will insert CheckedSmiUntag
      store(phi);
    }
    phi = 0x7fffffff;
    o.x = phi; // Tagging {phi}.
  }
}

__native_PrepareFunctionForOptimization(store);
__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);

__native_OptimizeMaglevOnNextCall(foo);
foo(true);
foo(false);
