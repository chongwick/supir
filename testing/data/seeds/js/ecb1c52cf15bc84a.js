function foo(a, b) {
  var result = a / 35;
  result += 50 / b;
  result += a / b;
  result += a / -1;
  result += a / 1;
  result += a / 4;
  result += a / -4;
  return result / b;
}

__native_PrepareFunctionForOptimization(foo);
foo(700, 5);
var r1 = foo(700, 5);
__native_OptimizeFunctionOnNextCall(foo);
var r2 = foo(700, 5);

assertEquals(r1, r2);

function boo(value) {
  return value / -1;
}

// Test deoptimization of MinInt / -1.
__native_PrepareFunctionForOptimization(boo);
assertEquals(2147483600, boo(-2147483600));
assertEquals(2147483600, boo(-2147483600));
__native_OptimizeFunctionOnNextCall(boo);
assertEquals(2147483600, boo(-2147483600));
assertEquals(2147483648, boo(-2147483648));
