function foo(obj, dummy) {
  obj.x = "dong";
  obj.y = undefined;
}

function bar() {
  const obj = {"x": "ding"};
  foo(obj);
  return obj['x'];
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
assertEquals(bar(), "dong");
assertEquals(bar(), "dong");

__native_OptimizeMaglevOnNextCall(bar);
gc();
assertEquals(bar(), "dong");
