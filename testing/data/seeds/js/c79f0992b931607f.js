function Bar(x) {
  this.bar = x
}

function foo(x) {
  return new Bar(...x, 1);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo([1]).bar);
assertEquals(2, foo([2]).bar);
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1, foo([1]).bar);
assertEquals(2, foo([2]).bar);
assertMaglevved(foo);
