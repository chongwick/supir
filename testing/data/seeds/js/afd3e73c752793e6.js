function foo(o) {
  for (const x of o) {
    o[100] = 1;
    try { x.push(); } catch (e) {}
  }
}

__native_PrepareFunctionForOptimization(foo);
foo([1]);
foo([1]);
__native_OptimizeFunctionOnNextCall(foo);
foo([1]);
