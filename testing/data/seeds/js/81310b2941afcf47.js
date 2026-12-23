function foo() {
  let phi1 = 0;
  let phi2 = 0;
  let phi3 = 0;
  for (let i = 0; i < 42; i++) {
    phi1 = phi2;
    phi2 = 0;
    phi3 = phi1;
  }
  return phi3;
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
