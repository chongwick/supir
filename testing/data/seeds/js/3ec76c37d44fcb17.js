function bar(f, permissive = true) {
  try {
    return f();
  } catch (e) {
  }
}

function foo() {
  const x = bar(() => [100.1, 0.0][1]);
  const y = bar(() => Array(x));
  __native_DebugPrint(y);
  "foo"[y];
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
