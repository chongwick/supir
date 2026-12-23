const symbol = Symbol();

function foo(x) {
  try { x[symbol] = 42 } catch (e) {}
  new Number();
}

__native_PrepareFunctionForOptimization(foo);
foo({});
__native_OptimizeFunctionOnNextCall(foo);
foo({});
