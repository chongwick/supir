let x = 42;
(function() {
  function foo() {
    return x + 1;
  }
  // It should optimize load as constant.
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(43, foo());
  assertEquals(43, foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(43, foo());
  assertOptimized(foo);

  // Deopt.
  x = 4;
  assertUnoptimized(foo);
  // Kill potential opt jobs
  __native_DeoptimizeFunction(foo);

  // It should optimize as Smi load.
  assertEquals(5, foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(5, foo());
  assertOptimized(foo);

  // Deopt.
  x = 4.2;
  assertUnoptimized(foo);
  __native_DeoptimizeFunction(foo);

  // It should optimize as Double load.
  assertEquals(5.2, foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(5.2, foo());
  assertOptimized(foo);

  // Deopt.
  x = null;
  assertUnoptimized(foo);
  __native_DeoptimizeFunction(foo);

  // It should optimize generically and not add any dependency.
  assertEquals(1, foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(1, foo());
  assertOptimized(foo);

  // It shouldn't deopt.
  x = {};
  assertOptimized(foo);
})();


// Dynamic look up with eval.
let y = 0.5;
(function() {
  function foo() {
    eval("var y = 0");
    return function bar() {
      __native_PrepareFunctionForOptimization(bar);
      __native_OptimizeMaglevOnNextCall(bar);
      return y;
    };
  }

  // Ensure that the slot transition to MutableHeapNumber.
  y = 2.5;

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo()());
  assertEquals(0, foo()());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(0, foo()());
  assertOptimized(foo);

  // We should not deopt when transitioning to kOther.
  y = undefined;
  assertOptimized(foo);
})();
