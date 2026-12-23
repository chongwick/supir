(function FunctionCallerFromInlinedBuiltin() {
  function f() {
    function g() {
      Object.getOwnPropertyDescriptor(g, "caller");
    };
    [0].forEach(g);
  };
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();

(function FunctionArgumentsFromInlinedBuiltin() {
  function g() {
    g.arguments;
  }
  function f() {
    [0].forEach(g);
  };
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();
