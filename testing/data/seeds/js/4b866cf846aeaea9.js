function f() {
  return f.arguments;
}

function g(deopt) {
  var o = {x: 2};
  f();
  o.x = 1;
  deopt + 0;
  return o.x;
};
__native_PrepareFunctionForOptimization(g);
g(0);
g(0);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(1, g({}));
