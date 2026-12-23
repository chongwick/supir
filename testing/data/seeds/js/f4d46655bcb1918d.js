assertEquals(undefined, __native_ConstructConsString("a", "b"));

// Blocklisted intrinsics can have wrong arguments.
assertEquals(undefined, __native_ConstructConsString(1, 2, 3, 4));

// We don't care if an intrinsic actually exists.
assertEquals(undefined, __native_FooBar());

// Check allowlisted intrinsic.
assertNotEquals(undefined, __native_IsBeingInterpreted());

// Allowlisted runtime functions with too few args are ignored.
assertEquals(undefined, __native_DeoptimizeFunction());

// Superfluous arguments are ignored.
__native_DeoptimizeFunction(function() {}, undefined);
assertNotEquals(undefined, __native_IsBeingInterpreted(1, 2, 3));

// Test that the %AllocateHeapNumberWithValue builtin works as expected in the
// --fuzzing context.
(function testAllocateHeapNumberWithValue() {
  assertEquals(undefined, __native_AllocateHeapNumberWithValue());
  assertEquals(1, __native_AllocateHeapNumberWithValue(1));
  assertFalse(__native_IsSmi(__native_AllocateHeapNumberWithValue(1)));
  assertEquals(123, __native_AllocateHeapNumberWithValue("123"));
  assertEquals(NaN, __native_AllocateHeapNumberWithValue("Hello World!"));
  assertThrows(() => __native_AllocateHeapNumberWithValue(Symbol.iterator));
})();
