function empty() {}

function bar(a, b, c) {
  if (empty()) {
    empty(a, b, c);
  }
}

function foo(a) {
  var x = 1;
  bar();
  x + a;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo();
