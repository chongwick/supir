(function ThrowFromInlinedCallee() {
  let target = null;
  const thrower = {
    get y() {
      if (target !== null) target.a = {};
      throw 0;
    },
  };

  function inner() { thrower.y; }
  function outer(o) {
    o.a;
    try {
      inner();
    } catch (e) {
      return o.a + 1;
    }
  }

  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(outer);
  assertEquals(2, outer({a: 1}));
  assertEquals(2, outer({a: 1}));
  __native_OptimizeMaglevOnNextCall(outer);
  assertEquals(2, outer({a: 1}));
  const o = {a: 1};
  target = o;
  assertEquals('[object Object]1', outer(o));
})();

(function ThrowFromNestedInlinedCallee() {
  let target = null;
  const thrower = {
    get y() {
      if (target !== null) target.a = {};
      throw 0;
    },
  };

  function inner() { thrower.y; }
  function middle() { inner(); }
  function outer(o) {
    o.a;
    try {
      middle();
    } catch (e) {
      return o.a + 1;
    }
  }

  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(middle);
  __native_PrepareFunctionForOptimization(outer);
  assertEquals(2, outer({a: 1}));
  assertEquals(2, outer({a: 1}));
  __native_OptimizeMaglevOnNextCall(outer);
  assertEquals(2, outer({a: 1}));
  const o = {a: 1};
  target = o;
  assertEquals('[object Object]1', outer(o));
})();
