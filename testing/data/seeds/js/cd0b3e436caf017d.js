Array.prototype[10] = 2;

function foo() {
  try {
    [].forEach();
  } catch (e) {
  }
};

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
