var x = 0;
x = 42;

function foo(a, b) {
  let y = a < a;
  if (b) x = y;
};
__native_PrepareFunctionForOptimization(foo);
foo(1, false);
foo(1, false);
__native_OptimizeFunctionOnNextCall(foo);
foo(1, true);
