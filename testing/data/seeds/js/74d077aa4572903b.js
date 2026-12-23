function assertDoubleElementsKind(obj) {
  assertTrue(__native_HasDoubleElements(obj));
}

function assertSmiElementsKind(obj) {
  assertTrue(__native_HasSmiElements(obj));
}

function assertObjectElementsKind(obj) {
  assertTrue(__native_HasObjectElements(obj));
}

// Test with all Smi values
(() => {
  function foo() { return new Array(1, 2, 3); }

  __native_PrepareFunctionForOptimization(foo);
  let result = foo();
  assertSmiElementsKind(result);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo();
  assertSmiElementsKind(result);
  assertOptimized(foo);
  assertEquals([1, 2, 3], result);
})();

// Test with all Double values
(() => {
  function foo() { return new Array(1.1, 2.2, 3.3); }

  __native_PrepareFunctionForOptimization(foo);
  let result = foo();
  assertDoubleElementsKind(result);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo();
  assertDoubleElementsKind(result);
  assertOptimized(foo);
  assertEquals([1.1, 2.2, 3.3], result);
})();

// Test with mixed Smi and Double values
(() => {
  function foo() { return new Array(1, 2.2, 3); }

  __native_PrepareFunctionForOptimization(foo);
  let result = foo();
  assertDoubleElementsKind(result);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo();
  assertDoubleElementsKind(result);
  assertOptimized(foo);
  assertEquals([1, 2.2, 3], result);
})();

// Test with a non-number value
(() => {
  function foo() { return new Array(1.1, "hello", 3.3); }

  __native_PrepareFunctionForOptimization(foo);
  let result = foo();
  assertObjectElementsKind(result);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo();
  assertObjectElementsKind(result);
  assertOptimized(foo);
  assertEquals([1.1, "hello", 3.3], result);
})();

// --- Speculative cases with deopt ---

// Speculate PACKED_DOUBLE_ELEMENTS, deopt because of non-number
(() => {
  function foo(deopt) {
    let a = 1.1;
    let b = 2.2;
    let c = 3.3;
    if (deopt) {
      b = "hello";
    }
    return new Array(a, b, c);
  }

  __native_PrepareFunctionForOptimization(foo);
  let result = foo(false);
  assertDoubleElementsKind(result);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo(false);
  assertDoubleElementsKind(result);
  assertOptimized(foo);

  // Deopt
  result = foo(true);
  assertObjectElementsKind(result);
  assertUnoptimized(foo);
  assertEquals([1.1, "hello", 3.3], result);

  // Reoptimization will pick up the updated PACKED_ELEMENTS kind.
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  result = foo(true);
  assertObjectElementsKind(result);
  assertOptimized(foo);
})();
