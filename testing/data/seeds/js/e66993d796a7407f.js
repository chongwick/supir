function foo(o) {
  try {
    for (let p of o) {}
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);

foo(() => {});
foo([1, 2, 3]);

__native_OptimizeMaglevOnNextCall(foo);
foo();
