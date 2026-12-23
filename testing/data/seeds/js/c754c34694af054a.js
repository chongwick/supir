function foo() {
  for (let i = new Number(0); i < new Number(64); i += new Number(1)) {
    i = Math.max(i);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
