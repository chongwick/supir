function bar(obj) {
  assertTrue(obj.x === 'baz');
}

function foo() {
  bar({x: 'baz'});
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
