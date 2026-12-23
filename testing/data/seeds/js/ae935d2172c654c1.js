function foo(x) {
  return x !== this.length;
}

__native_PrepareFunctionForOptimization(foo);
foo("test");

for (let i = 0; i < 5; i++) {
  __native_PrepareFunctionForOptimization(__native_GetFunctionForCurrentFrame());
  __native_OptimizeOsr();
  const arr = Array();
  arr.forEach(foo, arr);
}
