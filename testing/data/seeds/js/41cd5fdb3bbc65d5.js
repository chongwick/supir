function add3(a, b, c) { return a + b + c; }
function add2(a, b) { return a + b; }

function call_arg(f, a, b, c) {
  return f(a, b, c);
}

__native_PrepareFunctionForOptimization(call_arg);
assertEquals(15, call_arg(add3, 3, 5, 7));
assertEquals(8, call_arg(add2, 3, 5, 7));
__native_OptimizeFunctionOnNextCall(call_arg);
assertEquals(15, call_arg(add3, 3, 5, 7));
assertEquals(8, call_arg(add2, 3, 5, 7));
assertOptimized(call_arg);
