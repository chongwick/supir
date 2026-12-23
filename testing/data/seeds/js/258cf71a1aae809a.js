function foo(x) {
  var a = [];
  for (var k1 in x) {
    for (var k2 in x) {
      a.k2;
    }
  }
  return a.join();
}

__native_PrepareFunctionForOptimization(foo);
foo({p: 42});
__native_OptimizeFunctionOnNextCall(foo);
foo();
