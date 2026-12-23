function stack_overflow() {
  try {
    return stack_overflow();
  } catch(e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(stack_overflow);
assertEquals(42, stack_overflow());

__native_OptimizeFunctionOnNextCall(stack_overflow);
assertEquals(42, stack_overflow());
assertOptimized(stack_overflow);
