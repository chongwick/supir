const h0 = __native_AllocateHeapNumberWithValue(0);
const h42 = __native_AllocateHeapNumberWithValue(42);
const hm0 = __native_AllocateHeapNumberWithValue(-0);
const hnan = __native_AllocateHeapNumberWithValue(NaN);

const o = {h: 's'};
o.h = {};

function foo(c) {
  let x =
      c === 0 ? h0 : c === 1 ? h42 : c === 2 ? hm0 : c === 3 ? hnan : undefined;
  o.h = x;
  return x | 0;
}

__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 5; i++) foo(i);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(0));
assertFalse(__native_IsSmi(o.h));
assertTrue(Object.is(o.h, 0));
__native_HeapObjectVerify(o);

assertEquals(42, foo(1));
assertFalse(__native_IsSmi(o.h));
assertEquals(42, o.h);
__native_HeapObjectVerify(o);

assertEquals(0, foo(2));
assertFalse(__native_IsSmi(o.h));
assertTrue(Object.is(o.h, -0));
__native_HeapObjectVerify(o);

assertEquals(0, foo(3));
assertFalse(__native_IsSmi(o.h));
assertTrue(Number.isNaN(o.h));
__native_HeapObjectVerify(o);

assertEquals(0, foo(4));
assertFalse(__native_IsSmi(o.h));
assertEquals(undefined, o.h);
__native_HeapObjectVerify(o);
