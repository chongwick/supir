var U16 = new Uint16Array(2);
U16[0] = 0xffff;

function foo(a, i) {
  return U16[0] === 0xffff;
};
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo());
assertTrue(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
