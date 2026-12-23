function bar(c) {
  c+c+c+c+c+c+c+c+c+c+c+c; // preventing eager inlining.
  return c ? 0x7ffffff1 : 42;
}

function foo(arr, c) {
  let x = bar(c);
  x + 2;
  arr.push(x);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo([], false);

__native_OptimizeMaglevOnNextCall(foo);
foo([], true);
