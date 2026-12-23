const maxLength = __native_StringMaxLength();
const s = 'A'.repeat(maxLength);

function foo(s) {
  let x = s.lastIndexOf("", maxLength);
  return x === maxLength;
};
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo(s));
assertTrue(foo(s));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(s));
