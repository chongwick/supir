function withEval(expr, filter) {
  __native_PrepareFunctionForOptimization(filter);
  function walk(v) {
    for (var i in v) {
      for (var i in v) {}
    }
    __native_OptimizeFunctionOnNextCall(filter);
    return filter(v);
  }

  var o = eval(expr);
  return walk(o);
}

function makeTagInfoJSON(n) {
  var a = new Array(n);
  for (var i = 0; i < n; i++) a.push('{}');
  return a;
}

var expr = '([' + makeTagInfoJSON(128).join(', ') + '])';

__native_PrepareFunctionForOptimization(withEval);
for (var n = 0; n < 5; n++) {
  withEval(expr, function(a) { return a; });
}
__native_OptimizeFunctionOnNextCall(withEval);
withEval(expr, function(a) { return a; });
