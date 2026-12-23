function foo() {
};
for (var i = 0; i < 40000; i++) {
  foo = foo.bind();
}
function bar() {
  new foo();
};
__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
