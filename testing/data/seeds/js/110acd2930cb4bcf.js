function baz(x, f) {
  return x.length;
};

function bar(x, y) {
  if (y) {}
  baz(x, function() {
    return x;
  });
};

function foo(x) {
  bar(x, '');
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo(['a']);
