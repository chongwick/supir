function foo(s) {
  return s[5];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("f", foo("abcdef"));
assertEquals(undefined, foo("a"));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("f", foo("abcdef"));
assertEquals(undefined, foo("a"));
assertOptimized(foo);

// Now mess with the String.prototype.
String.prototype.__proto__ = new Proxy(String.prototype.__proto__, {
  get(target, property) {
    return "5";
  }
});

assertUnoptimized(foo);
__native_DeoptimizeFunction(foo);
assertEquals("f", foo("abcdef"));
__native_PrepareFunctionForOptimization(foo);
assertEquals("5", foo("a"));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("f", foo("abcdef"));
assertEquals("5", foo("a"));
assertOptimized(foo);
