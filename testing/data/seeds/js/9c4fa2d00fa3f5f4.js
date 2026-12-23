function* bar() { }

function foo() {
  for (let i = 0; i < 42; i++) {
    bar();
  }
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
