function foo() {
  var i;
  for (i in 'xxxxxxxx') {
    try { throw 42 } catch (e) {}
  }
  print(i);
  i['' + 'length'] = 42;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
