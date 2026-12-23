var m = (function() {
  "use asm";
  function f(x) {
    return x < 0;
  }
  function g(x) {
    return 0 < x;
  }
  return { f: f, g: g };
})();
var f = m.f;
var g = m.g;

var counter = 0;

function deopt(f) {
  return {
    toString : function() {
      __native_DeoptimizeFunction(f);
      counter++;
      return "2";
    }
  };
}

__native_PrepareFunctionForOptimization(f);
assertEquals(false, f(deopt(f)));
assertEquals(1, counter);

__native_OptimizeFunctionOnNextCall(f);
assertEquals(false, f(deopt(f)));
assertEquals(2, counter);

__native_PrepareFunctionForOptimization(g);
assertEquals(true, g(deopt(g)));
assertEquals(3, counter);

__native_OptimizeFunctionOnNextCall(g);
assertEquals(true, g(deopt(g)));
assertEquals(4, counter);
