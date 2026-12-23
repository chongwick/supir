function testThrowsNoDeopt(fn) {
  __native_PrepareFunctionForOptimization(fn);
  for (let i = 0; i < 5; i++) assertThrows(fn, TypeError);
  __native_OptimizeFunctionOnNextCall(fn);
  assertThrows(fn, TypeError);
  // Assert that the function is still optimized, i.e. no deopt happened when
  // calling it.
  assertOptimized(fn);
}

function testNoDeopt(fn, expected) {
  __native_PrepareFunctionForOptimization(fn);
  for (let i = 0; i < 5; i++) fn();
  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(expected, fn());
  assertOptimized(fn);
}

let symbol = Symbol("test");
testThrowsNoDeopt(() => 2 < symbol);
testThrowsNoDeopt(() => 2 > symbol);
testThrowsNoDeopt(() => 2 <= symbol);
testThrowsNoDeopt(() => 2 >= symbol);
testNoDeopt(() => 2 == symbol, false);
let invalidValueOf = {valueOf: () => +2n};
testThrowsNoDeopt(() => 2 < invalidValueOf);
testThrowsNoDeopt(() => 2 > invalidValueOf);
testThrowsNoDeopt(() => 2 <= invalidValueOf);
testThrowsNoDeopt(() => 2 >= invalidValueOf);
testThrowsNoDeopt(() => 2 == invalidValueOf);
