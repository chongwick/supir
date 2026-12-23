function test_shr(left) {
  var errors = 0;

  for (var i = 1; i < 1024; i++) {
    var temp = left >>> i;
    if (temp < 0) {
      errors++;
    }
  }

  return errors;
}

__native_PrepareFunctionForOptimization(test_shr);
assertEquals(0, test_shr(1));
__native_OptimizeFunctionOnNextCall(test_shr);
for (var i = 5; i >= -5; i--) {
  assertEquals(0, test_shr(i));
}


(function () {
  function foo(x, b, array) {
    var y;
    x = x >>> 0;
    b ? (y = x | 0) : (y = x);
    return array[y];
  }

  __native_PrepareFunctionForOptimization(foo);
  foo(111, true, new Array(42));
  foo(111, true, new Array(42));
  __native_OptimizeFunctionOnNextCall(foo);
  foo(-111, true, new Array(42));
})();

(function () {
  function foo(x, b, array) {
    var y;
    x = x >>> 0;
    b ? (y = x | 0) : (y = x);
    return array[y];
  }

  __native_PrepareFunctionForOptimization(foo);
  foo(111, true, new Array(42));
  foo(111, true, new Array(42));
  __native_OptimizeFunctionOnNextCall(foo);
  foo(111, true, new Array(42));
})();
