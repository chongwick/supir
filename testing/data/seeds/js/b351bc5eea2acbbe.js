function g() {
  var f;
  class C extends eval("f = () => delete C; Array") {}
  f();
}

__native_PrepareFunctionForOptimization(g);
assertThrows(g, SyntaxError);
__native_OptimizeFunctionOnNextCall(g);
assertThrows(g, SyntaxError);
