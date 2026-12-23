let arr = [1.1, , 3.3, 4.4];
arr[0] = 1.15; // Making sure {arr} isn't const.

function foo(i) {
  let v = arr[i];
  return v + -0.0;
}

__native_PrepareFunctionForOptimization(foo);
foo(0); // 1.15
assertEquals(NaN, foo(1)); // NaN

__native_OptimizeFunctionOnNextCall(foo);
foo(0); // 1.15
assertEquals(NaN, foo(1)); // NaN
