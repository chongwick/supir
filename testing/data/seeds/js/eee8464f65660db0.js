function foo(a) {
  const b = a & a;
  try { b(b, b, b); } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(2);
__native_OptimizeFunctionOnNextCall(foo);
foo(3);
