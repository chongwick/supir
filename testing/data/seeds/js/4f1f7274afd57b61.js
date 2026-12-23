(function TestGeneratorOSRSimple() {
  function* gen1() {
    for (var i = 0; i < 3; ++i) {
      if (i == 1) __native_OptimizeOsr();
    }
    return 23;
  }
  __native_PrepareFunctionForOptimization(gen1);
  var g = gen1();
  assertEquals({ value:23, done:true }, g.next());
})();

(function TestGeneratorOSRYieldAfterArming() {
  function* gen2() {
    for (var i = 0; i < 3; ++i) {
      if (i == 1) __native_OptimizeOsr();
      yield i;
    }
    return 23;
  }
  __native_PrepareFunctionForOptimization(gen2);
  var g = gen2();
  assertEquals({ value:0, done:false }, g.next());
  assertEquals({ value:1, done:false }, g.next());
  assertEquals({ value:2, done:false }, g.next());
  assertEquals({ value:23, done:true }, g.next());
})();

(function TestGeneratorOSRYieldBeforeArming() {
  function* gen3() {
    for (var i = 0; i < 3; ++i) {
      yield i;
      if (i == 1) __native_OptimizeOsr();
    }
    return 23;
  }
  __native_PrepareFunctionForOptimization(gen3);
  var g = gen3();
  assertEquals({ value:0, done:false }, g.next());
  assertEquals({ value:1, done:false }, g.next());
  assertEquals({ value:2, done:false }, g.next());
  assertEquals({ value:23, done:true }, g.next());
})();

(function TestGeneratorOSRNested() {
  function* gen4() {
    for (var i = 0; i < 3; ++i) {
      for (var j = 0; j < 3; ++j) {
        for (var k = 0; k < 10; ++k) {
          if (k == 5) __native_OptimizeOsr();
        }
        __native_PrepareFunctionForOptimization(gen4);
      }
      yield i;
    }
    return 23;
  }
  __native_PrepareFunctionForOptimization(gen4);
  var g = gen4();
  assertEquals({ value:0, done:false }, g.next());
  assertEquals({ value:1, done:false }, g.next());
  assertEquals({ value:2, done:false }, g.next());
  assertEquals({ value:23, done:true }, g.next());
})();
