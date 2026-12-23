function bar(o) {
  o.x = o.x + 1;
}

function foo() {
  let o = {x : 1};
  for (let i = 0; i < 2; i++) {
    bar(o);
  }
  return o.x;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), 3);
assertEquals(foo(), 3);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(), 3);
assertEquals(foo(), 3);
