function foo(arr) {
  var y = arr[59];
  var z = arr[59];
  return [undefined, y, z];
}

let arr = new Int32Array(64);

__native_PrepareFunctionForOptimization(foo);
assertEquals([undefined, 0, 0], foo(arr));
assertEquals([undefined, 0, 0], foo(arr));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals([undefined, 0, 0], foo(arr));
