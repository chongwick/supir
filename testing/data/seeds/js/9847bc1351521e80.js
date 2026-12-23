function* foo() {
  for (let i = 0; i < 10; i++) {
    yield 1;
  }
  return 0;
}

__native_PrepareFunctionForOptimization(foo);
g = foo();
__native_OptimizeFunctionOnNextCall(foo);
g.next();
g.next();
