function runner(f, expected) {
  assertEquals(expected, f.call(this));
}

function test(n) {
  function MyFunction() {
    var result = n * 2 + arguments.length;
    return result;
  };
  __native_PrepareFunctionForOptimization(MyFunction);
  for (var i = 0; i < 5; ++i) MyFunction();
  __native_OptimizeFunctionOnNextCall(MyFunction);
  runner(MyFunction, n * 2);
}

test(1);
test(42);
test(239);
