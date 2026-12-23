function bar(arr) { arr.pop(); }
__native_NeverOptimizeFunction(bar);

function foo(x) {
  let arr = [1, x, 3];
  bar(arr);
  arr[2] = 42;
  return arr;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals([1,undefined,42], foo());
assertEquals([1,undefined,42], foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals([1,undefined,42], foo());
