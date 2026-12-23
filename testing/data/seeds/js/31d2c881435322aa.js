let myConstant;  // Uninitialized!

function foo() {
  return myConstant;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
assertOptimized(foo);

// Change myConstant.
myConstant = 43;
assertUnoptimized(foo);
assertEquals(43, foo());
