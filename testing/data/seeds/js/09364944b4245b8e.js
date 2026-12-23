var s = "hello";

function foo() {
  return s[4];
};
__native_PrepareFunctionForOptimization(foo);
assertTrue('o' === foo());
assertTrue("o" === foo());
__native_OptimizeFunctionOnNextCall(foo);
assertTrue("o" === foo());

function bar() {
  return s[5];
};
__native_PrepareFunctionForOptimization(bar);
assertSame(undefined, bar());
assertSame(undefined, bar());
__native_OptimizeFunctionOnNextCall(bar);
assertSame(undefined, bar());
