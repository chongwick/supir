function foo(x) {
  var inner = function() {
    return x;
  }
  return inner();
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(1));
assertEquals(2, foo(2));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1, foo(1));
assertEquals(2, foo(2));
assertMaglevved(foo);
