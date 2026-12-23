function add(a, b) {
  return a + b;
}

function foo(arr, i, flag) {
  let c = (flag & 1) < 2;
  let x = arr[i];
  let p = c ? x : "str";
  let s = p + 0;
  let zero = c ? -0.0 : 1.5;
  return s + add(p, zero);
}

let arr = [1.5, 2.0, 3.5];
arr[5] = 4.0;

__native_PrepareFunctionForOptimization(add);
__native_PrepareFunctionForOptimization(foo);
add(1.5, 2.5);
foo(arr, 1, 0);

__native_OptimizeFunctionOnNextCall(foo);
foo(arr, 1, 0);
