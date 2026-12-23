function foo(s1, s2, c) {
  let str1 = s1 + s2;
  let o = { x : str1, y : 42 };
  if (c) {
    return o.x;
  }
  return o.y;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo("hello", " world!", false));
assertEquals(42, foo("hello", " world!", false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo("hello", " world!", false));
assertEquals("hello world!", foo("hello", " world!", true));
