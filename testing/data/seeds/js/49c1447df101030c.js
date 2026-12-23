function bar(obj) {
  // Add two dummy loads to make sure obj.b is in the same slot index as obj.a
  // in foo.
  obj.y;
  obj.x;
  return obj.b
}

function foo(obj) {
  bar(obj);
  return obj.a;
}

var obj = { a: 10, b: 20};
__native_PrepareFunctionForOptimization(foo);
__native_EnsureFeedbackVectorForFunction(bar);
foo(obj);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(10, foo(obj));
