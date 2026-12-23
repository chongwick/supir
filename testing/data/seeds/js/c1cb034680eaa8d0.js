function foo(a) {
  return a[1];
}

__native_PrepareFunctionForOptimization(foo);

// Read a hole from a holey double array.
foo([0.5, , 1.5]);

// No hole.
foo([0.5, 1.0, 1.5]);

__native_OptimizeMaglevOnNextCall(foo);

// Read a hole again.
foo([0.5, , 1.5]);

// No deopts since we generated code to handle the hole.
assertMaglevved(foo);
