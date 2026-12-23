function bar(value) {
  try { Object.getPrototypeOf(value); } catch (e) {}
}

function foo(a, b) {
  bar(a);
  const x = b & 65535;
  const y = x * 65535;
  bar(x);
  const z = y + (x * 65535);
  z >>> z;
  return 65535;
}
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo(4, -2);
__native_OptimizeMaglevOnNextCall(foo);
foo();
