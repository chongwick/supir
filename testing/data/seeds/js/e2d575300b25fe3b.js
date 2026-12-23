function foo () {
  try {
    [] = true;
  } catch (e) {
    return e;
  }
}

__native_PrepareFunctionForOptimization(foo);
const error1 = foo();
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(error1.message, foo().message);
