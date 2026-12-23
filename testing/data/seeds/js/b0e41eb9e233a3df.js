function foo(x) {
  let phi = 0;
  for (let i = x; i; i--) {
    phi & phi;
    phi = i;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(10);

__native_OptimizeMaglevOnNextCall(foo);
foo(10);
