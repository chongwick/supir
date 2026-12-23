function foo1(a, b) {
  return a + b;
}
__native_PrepareFunctionForOptimization(foo1);

function foo2() {
  return foo1('foo', 'bar');
}
__native_PrepareFunctionForOptimization(foo2);

assertEquals('foobar', foo2());
__native_OptimizeMaglevOnNextCall(foo2);
assertEquals('foobar', foo2());
assertMaglevved(foo2);
