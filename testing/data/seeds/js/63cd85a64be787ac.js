function foo(x) {
  const unused = -x;
}

__native_PrepareFunctionForOptimization(foo);
foo(2316465375n);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo({__proto__: Object(Symbol)}), TypeError);
