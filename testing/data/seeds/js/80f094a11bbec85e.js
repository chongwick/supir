function test() {
  assertEquals("string", typeof "");
  assertEquals("number", typeof 1.1);
  assertEquals("number", typeof 1);
  assertEquals("boolean", typeof true);
  assertEquals("function", typeof function() {});
  assertEquals("object", typeof null);
  assertEquals("object", typeof {});
  assertEquals("object", typeof /regex/);

  assertTrue(__native_IsSmi(1));
  assertFalse(__native_IsSmi(1.1));
  assertFalse(__native_IsSmi({}));

  assertTrue(__native_IsArray([1]));
  assertFalse(__native_IsArray(function() {}));

  assertTrue(__native_IsJSReceiver(new Date()));
  assertFalse(__native_IsJSReceiver(1));
}

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
