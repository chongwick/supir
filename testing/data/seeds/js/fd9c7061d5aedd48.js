function foo(x) {
  let phi = 0;
  for (let i = x; i; i--) {
    phi ^ 1;
    phi = i;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(10);

__native_OptimizeFunctionOnNextCall(foo);
foo(10);
