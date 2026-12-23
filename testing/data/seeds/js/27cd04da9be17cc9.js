var a = new Array();
function foo(x) {
  try {
    return x < 0 ? + error : x;
  } catch (e) {}
}

function bar(i) {
  return foo(foo(a[i] ^ a[i - 1] >>> 1) << 0);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
bar(1);
bar(2);
__native_OptimizeMaglevOnNextCall(bar);
bar(3);
