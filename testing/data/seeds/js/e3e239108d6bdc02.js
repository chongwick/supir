function foo() {
  var a = new Array(2);
  for (var i = 1; i > -1; i = i - 2) {
    if (i < a.length) a = new Array(i);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
