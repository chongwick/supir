const ta = new Uint8Array();
ta.__proto__ = { get length() { return 3; }};

function foo() {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(3, foo());

__native_OptimizeFunctionOnNextCall(foo);
const val = foo();
assertEquals(3, val);
assertOptimized(foo);
