function foo() {
  let v1 = -2564233261n;
  const v2 = "function".charCodeAt(2);
  return v1 + v1;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
