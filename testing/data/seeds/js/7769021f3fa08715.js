function* foo() {
  var f = `foo${ yield 'yielded' }bar`;
  return f;
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
var gen = foo();
assertEquals('yielded', gen.next('unused').value);
assertEquals('foobazbar', gen.next('baz').value);
