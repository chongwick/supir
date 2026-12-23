let big_index = 0x80000000;

let ta = new Uint8Array(big_index+0x40);

function foo(ta, index) {
  index |= 0;
  return ta[index];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(ta, 10));
assertEquals(0, foo(ta, 0x40000000));

ta[big_index] = 42;
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(ta, 10));
assertEquals(undefined, foo(ta, -2147483648));
