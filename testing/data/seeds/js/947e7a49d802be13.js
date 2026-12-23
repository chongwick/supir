let x = 42;

(function() {
  function foo(a) {
    x = a;
    return x;
  }
  // It should optimize load as constant.
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo(42));
  assertEquals(42, foo(42));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo(42));
  assertOptimized(foo);

  // Deopt.
  x = 4;
  assertUnoptimized(foo);
  // Kill potential opt jobs
  __native_DeoptimizeFunction(foo);

  // It should optimize as Smi store.
  assertEquals(5, foo(5));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(5, foo(5));
  assertOptimized(foo);

  // Deopt.
  x = 4.2;
  assertUnoptimized(foo);
  __native_DeoptimizeFunction(foo);

  // It should optimize as Double store.
  assertEquals(5.2, foo(5.2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(5.2, foo(5.2));
  assertOptimized(foo);

  // It doesn't deopt on Smis.
  assertEquals(7, foo(7));
  assertOptimized(foo);

  // Deopt.
  x = null;
  assertUnoptimized(foo);
  __native_DeoptimizeFunction(foo);

  // It should optimize generically and not add any dependency.
  assertEquals(1, foo(1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(1));
  assertOptimized(foo);

  // It shouldn't deopt.
  x = {};
  assertOptimized(foo);
})();

let y = undefined;
(function() {
  // Set slot property to kMutableHeapNumber
  y = 4.2;
  function foo() {
    return y;
  }
  // We should allocate a new heap number,
  // instead of leaking it.
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(4.2, foo());
  assertEquals(4.2, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(4.2, foo());
  assertOptimized(foo);

  let z = foo();

  // If we mutate y, we shouldn't mutate `z`
  y = 5.2;
  assertEquals(4.2, z);
  assertEquals(5.2, y);

  // The same thing should happen if we mutate
  // via on optimized code.
  function bar() {
    return y = 6.2;
  }
  __native_PrepareFunctionForOptimization(bar);
  bar();
  bar();
  __native_OptimizeFunctionOnNextCall(bar);
  bar();
  assertOptimized(bar);

  y = 5.2;
  z = foo();
  bar();
  assertEquals(5.2, z);
  assertEquals(6.2, y);

  y = 4.2;
  bar();
  z = y;
  bar();
  y = 5.2;
  assertEquals(6.2, z);
  assertEquals(5.2, y);

  // And foo was never deoptimized.
  assertOptimized(foo);
})();
