function foo(a) {
  return a[1];
}

__native_PrepareFunctionForOptimization(foo);

// Read OOB.
foo([0.5]);

// No OOB from a different elements kind.
foo([1, 2, 3]);

__native_OptimizeMaglevOnNextCall(foo);

// Read OOB again.
foo([0.5]);

// No deopts since we generated code to handle the OOB.
assertMaglevved(foo);
