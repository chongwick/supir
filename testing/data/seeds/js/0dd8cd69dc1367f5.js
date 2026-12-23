function f(x) {
  var v = x;
  for (i = 0; i < 1; i++) {
    v.apply(this, arguments);
  }
};
__native_PrepareFunctionForOptimization(f);
function g() {}

f(g);
f(g);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(function() {
  f('----');
}, TypeError);
