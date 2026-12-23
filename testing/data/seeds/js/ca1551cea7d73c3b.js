function bar(a, b) {
  if (a instanceof Array) {
    for (var i = 0; i < a.length; i++) {
      if (!bar(a[i], b[i])) return false;
    }
  }
}

function foo() {
  bar();
  bar();
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
bar([[, 1.5], {}], [[, 1.5], {}]);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
