function foo() {
  try {
    eval();
    x.prop;
  } catch {
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

let x;
