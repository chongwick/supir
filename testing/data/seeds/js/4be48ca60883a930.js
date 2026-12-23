var str = new String();
function bar(a, b) {
  return a == b;
}
function baz(a) {
  return str === a;
}

function foo(a, b) {
  bar(a, b);
  bar(b, b);
  bar(a, b);
  baz();
  baz();
  return baz(b);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
foo();
foo(() => true, () => false);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(() => true, str));
