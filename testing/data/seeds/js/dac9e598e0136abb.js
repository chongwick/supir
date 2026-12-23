function outer() {
  var val = 0;

  function foo() {
    val = 0;
    val;
    var z = false;
    var y = true;
    if (!z) {
      while (z = !z) {
        if (y) val++;
      }
    }
    return val++;
  };
  __native_PrepareFunctionForOptimization(foo);
  return foo;
}

var foo = outer();

assertEquals(1, foo());
assertEquals(1, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo());
