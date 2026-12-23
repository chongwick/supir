(new Uint8Array()).buffer.transfer();

const ta = new Uint8Array(128);
function foo(a) {
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

foo(ta);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(128, foo(ta));
assertOptimized(foo);

ta.buffer.transfer();

assertOptimized(foo);
assertEquals(0, foo(ta));
