Object.defineProperty(Uint8Array.prototype.__proto__, "length",
                      { get() { return 42; } });

function foo() {
  return (new Uint8Array()).length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(42, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo());
assertOptimized(foo);
