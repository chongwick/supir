function foo(index) {
  const array = new Uint8Array(8);
  array[index] = 42;
  return array;
}

__native_PrepareFunctionForOptimization(foo);

foo(0);
foo(0);

__native_OptimizeMaglevOnNextCall(foo);

foo(0);

// This call is one element past the end and should deoptimize.
foo(8);
