function inner_loop(x) {
  let s = 0;
  for (let i = 0; i < x; i++) {
    s += i;
  }
  return s;
}

function call_loop(x) {
  return inner_loop(x);
}

__native_PrepareFunctionForOptimization(inner_loop);
__native_PrepareFunctionForOptimization(call_loop);
assertEquals(15, call_loop(6));
__native_OptimizeFunctionOnNextCall(call_loop);
assertEquals(15, call_loop(6));
assertOptimized(call_loop);
