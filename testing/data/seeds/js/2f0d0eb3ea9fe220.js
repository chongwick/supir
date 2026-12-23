function f(e, i, a) {
  a[65535] = 42;
  a.e = a;
}
function foo() {
  const a = [1,2];
  a.e = 42;
  a.forEach(f);
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
