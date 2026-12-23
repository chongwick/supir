(function() {
  var result = [];
  var x = 0;

  function branch(b) {
    if (b == "deopt") {
      __native_DeoptimizeFunction(f);
      return "c";
    }

    return b ? "a" : "b";
  }

  function f(label, b1, b2, b3) {
    switch (label) {
      case "string":
        result.push(1);
        break;
      case branch(b1) + branch(b2):
        result.push(2);
        break;
      case 10:
        result.push(3);
        break;
      default:
        branch(b3);
        result.push(4);
        break;
      case x++:
        branch(b3);
        result.push(5);
        break;
    }
  }
  __native_PrepareFunctionForOptimization(f);

  function assertResult(r, label, b1, b2, b3) {
    f(label, b1, b2, b3);
    assertEquals(result, r);
    result = [];
  }

  // Warmup.
  assertResult([2], "aa", true, true);
  assertResult([2], "ab", true, false);
  assertResult([2], "ba", false, true);
  assertResult([2], "bb", false, false);
  assertEquals(0, x);
  assertResult([4], "other");
  assertEquals(1, x);
  assertResult([5], 1, true, true);
  assertResult([4], 1, true, true);
  assertResult([5], 3, true, true);
  assertResult([4], 3, true, true);
  assertResult([5], 5, true, true);
  assertResult([4], 5, true, true);
  assertEquals(7, x);

  // Test regular behavior.
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([2], "aa", true, true);
  assertResult([1], "string");
  assertResult([4], "other");
  assertEquals(8, x);
  assertResult([5], 8);
  assertEquals(9, x);

  // Test deopt at the beginning of the case label evaluation.
  __native_PrepareFunctionForOptimization(f);
  assertResult([2], "ca", "deopt", true);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4], "ca", "deopt", false);
  assertEquals(10, x);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);

  // Test deopt in the middle of the case label evaluation.
  assertResult([2], "ac", true, "deopt");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4], "ac", false, "deopt");
  assertEquals(11, x);

  // Test deopt in the default case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  print("here");
  assertResult([4], 10000, false, false, "deopt");
  assertEquals(12, x);

  // Test deopt in the default case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4], 10000, false, false, "deopt");
  assertEquals(13, x);

  // Test deopt in x++ case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([5], 13, false, false, "deopt");
  assertEquals(14, x);
})();


(function() {
  var result = [];
  var x = 0;

  function branch(b) {
    if (b == "deopt") {
      __native_DeoptimizeFunction(f);
      return "c";
    }

    return b ? "a" : "b";
  }

  function f(label, b1, b2, b3) {
    switch (label) {
      case "string":
        result.push(1);
        break;
      case branch(b1) + branch(b2):
        result.push(2);
        // Fall through.
      case 10:
        result.push(3);
        break;
      default:
        branch(b3);
        result.push(4);
        // Fall through.
      case x++:
        branch(b3);
        result.push(5);
        break;
    }
  }
  __native_PrepareFunctionForOptimization(f);

  function assertResult(r, label, b1, b2, b3) {
    f(label, b1, b2, b3);
    assertEquals(r, result);
    result = [];
  }

  // Warmup.
  assertResult([2,3], "aa", true, true);
  assertResult([2,3], "ab", true, false);
  assertResult([2,3], "ba", false, true);
  assertResult([2,3], "bb", false, false);
  assertEquals(0, x);
  assertResult([4,5], "other");
  assertEquals(1, x);
  assertResult([5], 1, true, true);
  assertResult([4,5], 1, true, true);
  assertResult([5], 3, true, true);
  assertResult([4,5], 3, true, true);
  assertResult([5], 5, true, true);
  assertResult([4,5], 5, true, true);
  assertEquals(7, x);

  // Test regular behavior.
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([2,3], "aa", true, true);
  assertResult([1], "string");
  assertResult([4,5], "other");
  assertEquals(8, x);
  assertResult([5], 8);
  assertEquals(9, x);

  // Test deopt at the beginning of the case label evaluation.
  __native_PrepareFunctionForOptimization(f);
  assertResult([2,3], "ca", "deopt", true);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4,5], "ca", "deopt", false);
  assertEquals(10, x);
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);

  // Test deopt in the middle of the case label evaluation.
  assertResult([2,3], "ac", true, "deopt");
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4,5], "ac", false, "deopt");
  assertEquals(11, x);

  // Test deopt in the default case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  print("here");
  assertResult([4,5], 10000, false, false, "deopt");
  assertEquals(12, x);

  // Test deopt in the default case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([4,5], 10000, false, false, "deopt");
  assertEquals(13, x);

  // Test deopt in x++ case.
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertResult([5], 13, false, false, "deopt");
  assertEquals(14, x);
})();
