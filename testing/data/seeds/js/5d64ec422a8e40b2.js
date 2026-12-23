function g() {}
__native_NeverOptimizeFunction(g);

function foo(s1, s2, deopt_n) {
  let str1 = "> " + s1;
  if (deopt_n == 0) {
    g();
    return str1;
  }
  let str2 = str1 + " 23";
  if (deopt_n == 1) {
    g();
    return str2;
  }
  let str3 = str2 + " 45";
  if (deopt_n == 2) {
    g();
    return str3;
  }
  return s1 + s2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("a bc d", foo("a b", "c d", -1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("a bc d", foo("a b", "c d", -1));
assertEquals("> a b", foo("a b", "c d", 0));


__native_ClearFunctionFeedback(foo);
__native_PrepareFunctionForOptimization(foo);
assertEquals("a bc d", foo("a b", "c d", -1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("a bc d", foo("a b", "c d", -1));
assertEquals("> a b 23", foo("a b", "c d", 1));


__native_ClearFunctionFeedback(foo);
__native_PrepareFunctionForOptimization(foo);
assertEquals("a bc d", foo("a b", "c d", -1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("a bc d", foo("a b", "c d", -1));
assertEquals("> a b 23 45", foo("a b", "c d", 2));
