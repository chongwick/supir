function h(g) {
  return g();
}

function f() {
  var g;
  for (var i = 0; i < 10; i++) {
    var y = i;
    if (i === 5) {
      g = function() {
        return y;
      };
      __native_PrepareFunctionForOptimization(h);
      assertEquals(5, h(g));
      assertEquals(5, h(g));
      __native_OptimizeFunctionOnNextCall(h);
      assertEquals(5, h(g));
    }
  }
  return g;
}

var myg = f();

assertEquals(9, h(myg));
