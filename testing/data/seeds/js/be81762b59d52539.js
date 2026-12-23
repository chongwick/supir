function f() {
  var o = {};
  o.a = 1;
}
function g() {
  var o = {['a']: function() {}};
  f();
};
__native_PrepareFunctionForOptimization(g);
f();
f();
__native_OptimizeFunctionOnNextCall(g);
g();
