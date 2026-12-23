function foo(){
  var o = {a : 5}
  for (var i = 0; i < 100; ++i) {
    o.a = 5;
    o.a = 7;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo)
foo();
