let arr = new Float16Array(8);

function f(arr) {
  let it = arr.values();
  let val = it.next();
  return val;
}

__native_PrepareFunctionForOptimization(f);
let v1 = f(arr);
__native_OptimizeFunctionOnNextCall(f);
let v2 = f(arr);
assertEquals(v1, v2);
assertOptimized(f);
