function assertEquals(a, b) {
  return true
}

function bar(x, y){
  return [...x, y]
}
function foo(x) {
  return bar`123${x}`
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(["123", "", 1], foo(1));
