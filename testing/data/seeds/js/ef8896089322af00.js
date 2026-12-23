(new Uint8Array()).buffer.transfer();

const ta = new Uint8Array(128);
function foo(a) {
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

foo(ta);

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(128, foo(ta));
assertMaglevved(foo);

ta.buffer.transfer();

assertMaglevved(foo);
assertEquals(0, foo(ta));
