function observe(x, y) {
  return x;
}

function test(x) {
  return observe(1, (false || false, x + 1));
};
__native_PrepareFunctionForOptimization(test);
for (var i = 0; i < 5; ++i) test(0);
__native_OptimizeFunctionOnNextCall(test);
test(0);

test("a");
