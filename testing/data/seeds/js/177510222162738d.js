(function TestDeoptInNamedSuperGetter() {
  class C { m() { return 23 } }
  class D extends C { f() { return super.boom() } }

  var should_deoptimize_caller = false;
  Object.defineProperty(C.prototype, "boom", { get: function() {
    if (should_deoptimize_caller) __native_DeoptimizeFunction(D.prototype.f);
    return this.m
  }});

  __native_PrepareFunctionForOptimization(D.prototype.f);
  assertEquals(23, new D().f());
  assertEquals(23, new D().f());
  __native_OptimizeFunctionOnNextCall(D.prototype.f);
  assertEquals(23, new D().f());
  should_deoptimize_caller = true;
  assertEquals(23, new D().f());
})();

(function TestDeoptInKeyedSuperGetter() {
  class C { m() { return 23 } }
  class D extends C { f(name) { return super[name]() } }

  var should_deoptimize_caller = false;
  Object.defineProperty(C.prototype, "boom", { get: function() {
    if (should_deoptimize_caller) __native_DeoptimizeFunction(D.prototype.f);
    return this.m
  }});

  __native_PrepareFunctionForOptimization(D.prototype.f);
  assertEquals(23, new D().f("boom"));
  assertEquals(23, new D().f("boom"));
  __native_OptimizeFunctionOnNextCall(D.prototype.f);
  assertEquals(23, new D().f("boom"));
  should_deoptimize_caller = true;
  assertEquals(23, new D().f("boom"));
})();
