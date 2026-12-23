let arr = [undefined];
arr[0] = 1;
let v7 = arr[0];

function foo(b, storeHere) {
  const phi = b ? v7 : 5.6;
  0 % phi;
  storeHere.p = phi;
}
__native_PrepareFunctionForOptimization(foo);
const obj = { p: {} };
foo(0, obj);
__native_OptimizeMaglevOnNextCall(foo);
foo(1, obj);
