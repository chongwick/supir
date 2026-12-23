(function ApplyArgumentsDeoptInReceiverMapCheck() {
  function invoker(h, r) {
    return function XXXXX() {
      var res = h.apply({ fffffff : r(this) }, arguments);
      return res;
    };
  }

  var y = invoker(m, selfOf);
  __native_PrepareFunctionForOptimization(y);

  function selfOf(c) {
    var sssss = c.self_;
    return sssss;
  }

  function m() {
    return this.fffffff;
  }

  y.apply({ self_ : 3 });
  y.apply({ self_ : 3 });
  y.apply({ self_ : 3 });

  __native_OptimizeFunctionOnNextCall(y);

  assertEquals(y.apply({ self_ : 3, uuu : 4 }), 3);
})();

(function ApplyArgumentsDeoptInReceiverExplicit() {
  function f() { return this + 21; }

  function deopt() {
    __native_DeoptimizeFunction(XXXXX);
    return 21;
  }

  function XXXXX() {
    return f.apply(deopt(), arguments);
  };

  __native_PrepareFunctionForOptimization(XXXXX);
  XXXXX();
  XXXXX();
  XXXXX();

  __native_OptimizeFunctionOnNextCall(XXXXX);

  assertEquals(42, XXXXX());
})();
