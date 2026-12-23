function foo() {
  assertEquals(2, arguments.length);
}

function bar() {
  G.x;
  return foo.apply(this, arguments);
}

function baz() {
  return bar(1, 2);
};
__native_PrepareFunctionForOptimization(baz);
G = {
  x: 0
};
baz();
baz();
__native_OptimizeFunctionOnNextCall(baz);
baz();
delete G.x;
baz();
