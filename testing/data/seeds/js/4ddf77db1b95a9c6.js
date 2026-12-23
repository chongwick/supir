function foo() {
  class C5 {}
  try { [C5].forEach(C5); }
  catch {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
