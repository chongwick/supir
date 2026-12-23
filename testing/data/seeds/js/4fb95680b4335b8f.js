(function TestGeneratorMaterialization() {
  function* f([x]) { yield x }
  // No warm-up of {f} to trigger soft deopt.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  var gen = f([23]);
  assertEquals("[object Generator]", gen.toString());
  assertEquals({ done:false, value:23 }, gen.next());
  assertEquals({ done:true, value:undefined }, gen.next());
})();

(function TestGeneratorMaterializationWithProperties() {
  function* f(x = (__native__DeoptimizeNow(), 23)) { yield x }
  function g() {
    var gen = f();
    gen.p = 42;
    return gen;
  }
  function h() { f() }
  __native_PrepareFunctionForOptimization(h);
  // Enough warm-up to make {p} an in-object property.
  for (var i = 0; i < 100; ++i) { g(); h(); }
  __native_OptimizeFunctionOnNextCall(h);
  h();  // In {h} the generator does not escape.
})();
