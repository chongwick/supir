(function JSCreate() {
  function f(arg) {
    const o = Reflect.construct(Object, arguments, Proxy);
    o.foo = arg;
  }

  function g(i) {
    f(i);
  };
  __native_PrepareFunctionForOptimization(g);
  g(0);
  g(1);
  __native_OptimizeFunctionOnNextCall(g);
  g(2);
})();


(function JSCreateArray() {
  function f() {
    try {
      const o = Reflect.construct(Array, arguments, parseInt);
    } catch (e) {
    }
  }

  function g() {
    f();
  };
  __native_PrepareFunctionForOptimization(g);
  g();
  g();
  __native_OptimizeFunctionOnNextCall(g);
  g();
})();
