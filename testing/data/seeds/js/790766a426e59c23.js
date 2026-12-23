function inlined() {
  return 1;
}

function foo() {
  if (inlined() + 0.5 == null) return 'null';
  return 'non-null';
};
__native_PrepareFunctionForOptimization(foo);
assertEquals("non-null", foo());
assertEquals("non-null", foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("non-null", foo());
