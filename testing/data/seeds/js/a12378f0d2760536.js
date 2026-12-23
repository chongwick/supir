function foo() {
  try {
    return "number".charCodeAt(0n);
  } catch(e) {}
}
__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 3; i++) {
  foo();
}
__native_OptimizeFunctionOnNextCall(foo);
foo();
