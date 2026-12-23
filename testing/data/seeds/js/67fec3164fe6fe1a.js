function f(deopt) {
  var x = 1;
  if (deopt) {
    x = x + "foo";
    gc();
  }
  this.x = x;
}

function g(deopt) {
  return new f(deopt);
};
__native_PrepareFunctionForOptimization(g);
assertEquals({x: 1}, g(false));
assertEquals({x: 1}, g(false));
__native_OptimizeFunctionOnNextCall(g);
assertEquals({x: '1foo'}, g(true));
