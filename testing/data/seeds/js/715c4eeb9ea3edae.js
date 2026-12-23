function foo(x) {
  let v = 0;
  [ 2, 3 ].forEach(y => v += y + x);
}

__native_PrepareFunctionForOptimization(foo);
foo(3);
foo(3);

__native_OptimizeFunctionOnNextCall(foo);
foo();
