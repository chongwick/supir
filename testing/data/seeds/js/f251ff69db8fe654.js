function get(value = 4) {
  switch (typeof value) {
    case "number":
      return value;
  }
}

function bar (value = false) {
  return get(value);
}

function foo(a) {
  var x = 0;
  var y = 1;
  x = y + a;
  assertEquals(2, bar(x));
}

__native_PrepareFunctionForOptimization(foo);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
