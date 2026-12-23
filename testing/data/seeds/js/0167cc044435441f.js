let dummy;

function callWithDefault(f = true) {
  return f();
}

function foo(x) {
  let a = callWithDefault(() => Math.floor(x));
  return a + Math.floor(x);
}

__native_PrepareFunctionForOptimization(foo);
assertTrue(Number.isNaN(foo()));
assertTrue(Number.isNaN(foo()));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(Number.isNaN(foo()));
