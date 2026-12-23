{
  const obj = { toString: () => "custom" };

  function foo(a, b) {
    return a + b;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals("custom_suffix", foo(obj, "_suffix"));
  assertEquals("prefix_custom", foo("prefix_", obj));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("custom_suffix", foo(obj, "_suffix"));
  assertEquals("prefix_custom", foo("prefix_", obj));
}

// Test string addition with null and undefined.
{
  function foo(a, b) {
    return a + b;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals("null_suffix", foo(null, "_suffix"));
  assertEquals("prefix_null", foo("prefix_", null));
  assertEquals("undefined_suffix", foo(undefined, "_suffix"));
  assertEquals("prefix_undefined", foo("prefix_", undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("null_suffix", foo(null, "_suffix"));
  assertEquals("prefix_null", foo("prefix_", null));
  assertEquals("undefined_suffix", foo(undefined, "_suffix"));
  assertEquals("prefix_undefined", foo("prefix_", undefined));
}

// Test string addition with BigInts.
{
  const b = 123n;
  function foo(a, b) {
    return a + b;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals("123_suffix", foo(b, "_suffix"));
  assertEquals("prefix_123", foo("prefix_", b));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("123_suffix", foo(b, "_suffix"));
  assertEquals("prefix_123", foo("prefix_", b));
}

// Test string addition with Symbols, which should throw.
{
  const s = Symbol('foo');
  function foo(a, b) {
    return a + b;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(s, "_suffix"), TypeError);
  assertThrows(() => foo("prefix_", s), TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(s, "_suffix"), TypeError);
  assertThrows(() => foo("prefix_", s), TypeError);
}

// Test with an object that has a [@@toPrimitive] method.
{
  const obj = {
    [Symbol.toPrimitive](hint) {
      if (hint === 'number') {
        return 42;
      }
      if (hint === 'string') {
        return 'primitive';
      }
      return 'default';
    }
  };

  function foo(a, b) {
    return a + b;
  }

  __native_PrepareFunctionForOptimization(foo);
  // The '+' operator uses a 'default' hint for ToPrimitive.
  assertEquals("default_suffix", foo(obj, "_suffix"));
  assertEquals("prefix_default", foo("prefix_", obj));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("default_suffix", foo(obj, "_suffix"));
  assertEquals("prefix_default", foo("prefix_", obj));
}
