function boom() {
  var a = {foo: 'bar', foo: 'baz'};

  return a;
};
__native_PrepareFunctionForOptimization(boom);
assertEquals("baz", boom().foo);
assertEquals("baz", boom().foo);
__native_OptimizeFunctionOnNextCall(boom);
assertEquals("baz", boom().foo);
