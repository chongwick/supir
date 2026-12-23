'use strict';
function inl(x) {
  try {
    return x();
  } catch (e) {}
}
function foo() {
  for (let i = 0; i < 25; i++) {
    const x = inl(() => undef + 1);
    try {
      undef = x | foo;
    } catch (e) {}
  }
}
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(inl);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
