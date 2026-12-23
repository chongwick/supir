function f() {
  var o = {};
  function g() {
    o.x = 1;
    return Object.create(o);
  };
  __native_PrepareFunctionForOptimization(g);
  ;
  gc();
  o.x = 10;
  __native_OptimizeFunctionOnNextCall(g);
  g();
}
f();
f();
