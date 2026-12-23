(function() {
  var result = 0;
  var proto_set_func = function(p, s) {
    __native_NeverOptimizeFunction(proto_set_func);
    if (s) {
      p[0] = 1;
    }
  }
  var f = function(s) {
    var b = [,,];
    proto_set_func(b.__proto__, s);
    b[1] = 0;
    b[2] = 2;
    var sum = function(v,i,o) {
      result += v;
    };
    b.forEach(sum);
  };
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  f(true);
  f();
  assertEquals(12, result);
})();
