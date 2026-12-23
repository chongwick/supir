function foo(arg) {
  try {
    let v = 0n;
    for (let i = 0; i < arg, true; ++i) {
      3n + v; // This will throw on the 2nd iteration because {v} won't be a
              // BigInt anymore.
      v = arg;
      arg = i;
    }
  } catch(e) {
    return 42;
  }
  return 17;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(3));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(42, foo(3));
