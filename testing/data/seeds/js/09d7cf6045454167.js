function foo(inc) {
  let val = -2147483642 + inc;
}

__native_PrepareFunctionForOptimization(foo);
foo(42);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(Symbol()));
