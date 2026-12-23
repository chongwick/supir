function* gen() {
  for (let i = 0; i < 42; i++) {
    if (i > 15) {
      yield i;
    }
  }
}

function foo() {
  return gen();
}

__native_PrepareFunctionForOptimization(gen);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
