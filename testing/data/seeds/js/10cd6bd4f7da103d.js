function* bar() {
    yield* 1;
}

function foo() {
  try {
    bar();
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
