function bar(a = true) {
  try {} catch (e) {}
}

function foo() {
  try {
    const x = bar();
    "foo"[y];
    const y = z = () => x; 337459, {
      get: function () { y; },
    };
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
