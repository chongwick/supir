function bar() {
  return Error();
}

function foo() {
  const o = [];
  bar.call(o);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
