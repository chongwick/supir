function foo(obj) {
  obj[0x40000001] = obj;
}

__native_PrepareFunctionForOptimization(foo);
foo({});

__native_OptimizeFunctionOnNextCall(foo);
foo({});
