function foo(c) {
  return new c();
}
__native_PrepareFunctionForOptimization(foo);
foo(String);
__native_OptimizeMaglevOnNextCall(foo);
assertThrows(() => { foo(); });
