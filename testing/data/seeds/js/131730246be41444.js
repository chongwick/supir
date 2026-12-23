let arr = [1, 2, 3];

function f(useArrayIndex) {
  let index = useArrayIndex ? '1': '4294967296';
  return arr[index];
}

__native_PrepareFunctionForOptimization(f);
f(true);
f(true);

__native_OptimizeFunctionOnNextCall(f);
f(false);
assertUnoptimized(f);

__native_PrepareFunctionForOptimization(f);
f(true);
f(true);

__native_OptimizeFunctionOnNextCall(f);
f(true);

// no deopt here
f(false);
assertOptimized(f);
