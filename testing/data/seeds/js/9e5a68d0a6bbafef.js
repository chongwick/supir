function bar(a) {
  delete a[1];
}

function foo(a) {
  var d;
  for (d in a) {
    assertFalse(d === undefined);
    bar(a);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo([1,2]);
foo([2,3]);
__native_OptimizeFunctionOnNextCall(foo);
foo([1,2]);
