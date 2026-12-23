function bar(c) {
  c + c + c + c + c + c + c + c + c + c + c; // preventing eager inlining
  return c + 1.5;
}

function foo(arr, c) {
  arr[0] = bar(c);
}

let hf64_arr = [ 1.5, 2.5, /*hole*/, 4.5];

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(hf64_arr, 1);
assertEquals(hf64_arr[0], 2.5);

hf64_arr[0] = 1.5;

__native_OptimizeFunctionOnNextCall(foo);
foo(hf64_arr, 1);
assertEquals(hf64_arr[0], 2.5);
