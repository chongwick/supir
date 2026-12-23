function assertSame(expected, found) {
  if (found === expected) {
  } else if (expected !== expected && found !== found) {
  }
}

function foo() {
  var x = {var : 0.5};
  assertSame(x, x.val);
  return () => x;
};
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
