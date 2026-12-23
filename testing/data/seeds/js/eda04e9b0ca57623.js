const r = RegExp('bla');

function foo() {
  r.test('string');
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertOptimized(foo);

r.__proto__.exec = function() {
  return null;
}
Object.freeze(r.__proto__);

assertUnoptimized(foo);
foo();
