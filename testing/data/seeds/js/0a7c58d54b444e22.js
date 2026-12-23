function foo() {
  return (new Uint8Array(10)).length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(10, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(10, foo());
assertOptimized(foo);

Object.defineProperty(Uint8Array.prototype.__proto__, "length",
                      { get() { return 42; } });

assertUnoptimized(foo);
assertEquals(42, foo());
