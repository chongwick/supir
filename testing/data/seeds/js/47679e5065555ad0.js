function foo(src, packed) {
  let a = src[0];
  let o = { x: -0.0 };
  let b = o.x;
  let x = a + b;
  packed[0] = x;
}

const src_hole = [1.1, 2.2];
src_hole[8] = 1.5;
delete src_hole[0];

const packed = [1.1, 2.2];

__native_PrepareFunctionForOptimization(foo);
foo(src_hole, packed);
foo(src_hole, packed);
__native_OptimizeFunctionOnNextCall(foo);
foo(src_hole, packed);

assertTrue(0 in packed);
assertEquals(NaN, packed[0]);
assertEquals([2.2, NaN], packed.toReversed());
