function test(x) {
  try {
    throw new Error();
  } catch (e) {
    var y = {f: 1};
    var f = function() {
      var z = y;
      var g = function() {
        if (y.f === z.f) return x;
      };
      ;
      __native_PrepareFunctionForOptimization(g);
      __native_OptimizeFunctionOnNextCall(g);
      return g;
    };
    assertEquals(3, f()());
  }
}

test(3);
