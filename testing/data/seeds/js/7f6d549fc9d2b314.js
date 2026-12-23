function bar(f, permissive = true) {
  try {
    return f();
  } catch (e) {
  }
}

function foo() {
  const x = bar(() => 0.427);
  const y = bar(() => Array(x));
  "foo"[y];
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
