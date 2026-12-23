function foo(arr) {
  let v = 4.65;
    for (let i = 0; i < 1; i++) {
      v = arr[i];
    }
  return [v];
}

let a = [/*hole*/, 1.1];

__native_PrepareFunctionForOptimization(foo);
 foo(a);
__native_OptimizeMaglevOnNextCall(foo);
let r = foo(a);

function removeHoles(a) {
  return a.filter(x => true);
}
assertEquals(1, removeHoles(r).length);
