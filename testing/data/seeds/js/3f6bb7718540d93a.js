function f() {
  var g;
  {
    // TODO(keuchel): introduce let
    var x = 0;
    g = function () {
      x = x + 1;
      return x;
    }
  }
  return g;
}

var o = f();
__native_PrepareFunctionForOptimization(o);
assertEquals(1, o());
assertEquals(2, o());
assertEquals(3, o());
__native_OptimizeFunctionOnNextCall(o);
assertEquals(4, o());
