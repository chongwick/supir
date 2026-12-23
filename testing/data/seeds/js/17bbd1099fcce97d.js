(function () {
  var forceDeopt = 0;
  function inner(x) {
    "use strict";
    x = 2;
    // Do not remove this %DebugPrint as it makes sure the deopt happens
    // after the assignment and is not hoisted above the assignment.
    __native_DebugPrint(arguments[0]);
    forceDeopt + 1;
    return arguments[0];
  };
  __native_PrepareFunctionForOptimization(inner);
  assertEquals(1, inner(1));
  assertEquals(1, inner(1));
  __native_OptimizeFunctionOnNextCall(inner);
  assertEquals(1, inner(1));
  forceDeopt = "not a number";
  assertEquals(1, inner(1));
})();


// Test materialization of the arguments object when deoptimizing an
// inlined strict mode closure after modifying an argument.

(function () {
  var forceDeopt = 0;
  function inner(x) {
    "use strict";
    x = 2;
    // Do not remove this %DebugPrint as it makes sure the deopt happens
    // after the assignment and is not hoisted above the assignment.
    __native_DebugPrint(arguments[0]);
    forceDeopt + 1;
    return arguments[0];
  }

  function outer(x) {
    return inner(x);
  };
  __native_PrepareFunctionForOptimization(outer);
  assertEquals(1, outer(1));
  assertEquals(1, outer(1));
  __native_OptimizeFunctionOnNextCall(outer);
  assertEquals(1, outer(1));
  forceDeopt = "not a number";
  assertEquals(1, outer(1));
})();


// Test materialization of the multiple arguments objects when
// deoptimizing several inlined closure after modifying an argument.

(function () {
  var forceDeopt = 0;
  function inner(x, y, z) {
    "use strict";
    x = 3;
    // Do not remove this %DebugPrint as it makes sure the deopt happens
    // after the assignment and is not hoisted above the assignment.
    __native_DebugPrint(arguments[0]);
    forceDeopt + 1;
    return arguments[0];
  }

  function middle(x) {
    "use strict";
    x = 2;
    return inner(10 * x, 20 * x, 30 * x) + arguments[0];
  }

  function outer(x) {
    return middle(x);
  };
  __native_PrepareFunctionForOptimization(outer);
  assertEquals(21, outer(1));
  assertEquals(21, outer(1));
  __native_OptimizeFunctionOnNextCall(outer);
  assertEquals(21, outer(1));
  forceDeopt = "not a number";
  assertEquals(21, outer(1));
})();
