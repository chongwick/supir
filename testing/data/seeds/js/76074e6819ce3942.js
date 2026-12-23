const ta = new Uint8Array(100);

function foo() {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(100, foo());

__native_OptimizeFunctionOnNextCall(foo);
const val1 = foo();
assertEquals(100, val1);
assertOptimized(foo);

ta.__proto__ = { get length() { return 3; }};

assertUnoptimized(foo);

const val2 = foo();
assertEquals(3, val2);
