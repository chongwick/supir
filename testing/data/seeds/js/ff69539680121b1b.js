function foo(arr) {
  arr.forEach(() => {});
  return arr.length;
}

let arr = [,1];
__native_PrepareFunctionForOptimization(foo);
assertEquals(2, foo(arr));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2, foo(arr));
