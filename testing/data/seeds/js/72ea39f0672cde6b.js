let string = "foobar";

function f(useArrayIndex) {
  let index = useArrayIndex ? '1': '4294967296';
  return string.charCodeAt(index);
}

__native_PrepareFunctionForOptimization(f);
f(true);

__native_OptimizeFunctionOnNextCall(f);
f(false);
assertUnoptimized(f);

__native_PrepareFunctionForOptimization(f);
f(true);

// Might deopt again with oob support since the argument cannot be converted to an index
__native_OptimizeFunctionOnNextCall(f);
f(false);

__native_PrepareFunctionForOptimization(f);
f(true);

__native_OptimizeFunctionOnNextCall(f);
f(true);

// no deopt here
f(false);
assertOptimized(f);
