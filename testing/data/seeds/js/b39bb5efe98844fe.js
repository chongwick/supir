function bar(x, y){
  return [...x, y]
}
function foo(x) {
  return bar`123${x}`
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(["123", "", 1], foo(1));
assertEquals(["123", "", 2], foo(2));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(["123", "", 1], foo(1));
assertEquals(["123", "", 2], foo(2));
assertMaglevved(foo);
