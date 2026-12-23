let o = { x : "abc" };

function foo() {
  o.x = arguments[0];
}

__native_PrepareFunctionForOptimization(foo);
foo(42);
foo(42);

__native_OptimizeFunctionOnNextCall(foo);
foo(42);
