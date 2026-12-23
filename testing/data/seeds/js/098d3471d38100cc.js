var global = 0;
var MAX = 5;

// Attempt to inline strcit in non-strict.

function strictToBeInlined(n) {
  "use strict";
  global = "strict";
  if (n == MAX) { undefined_variable_strict = "value"; }
}

function nonstrictCallStrict(n) {
  strictToBeInlined(n);
}
__native_PrepareFunctionForOptimization(nonstrictCallStrict);

(function testInlineStrictInNonStrict() {
  for (var i = 0; i <= MAX; i ++) {
    try {
      if (i == MAX - 1) __native_OptimizeFunctionOnNextCall(nonstrictCallStrict);
      nonstrictCallStrict(i);
    } catch (e) {
      assertInstanceof(e, ReferenceError);
      assertEquals(MAX, i);
      return;
    }
  }
  fail("ReferenceError after MAX iterations", "no exception");
})();

// Attempt to inline non-strict in strict.

function nonstrictToBeInlined(n) {
  global = "nonstrict";
  if (n == MAX) { undefined_variable_nonstrict = "The nonstrict value"; }
}

function strictCallNonStrict(n) {
  "use strict";
  nonstrictToBeInlined(n);
}
__native_PrepareFunctionForOptimization(strictCallNonStrict);

(function testInlineNonStrictInStrict() {
  for (var i = 0; i <= MAX; i ++) {
    try {
      if (i == MAX - 1) __native_OptimizeFunctionOnNextCall(strictCallNonStrict);
      strictCallNonStrict(i);
    } catch (e) {
      fail("no exception", "exception");
    }
  }
  assertEquals("The nonstrict value", undefined_variable_nonstrict);
})();

// Optimize strict function.

function strictAssignToUndefined(n) {
  "use strict";
  global = "strict";
  if (n == MAX) { undefined_variable_strict_2 = "value"; }
}
__native_PrepareFunctionForOptimization(nonstrictCallStrict);

(function testOptimizeStrictAssignToUndefined() {
  for (var i = 0; i <= MAX; i ++) {
    try {
      if (i == MAX - 1) __native_OptimizeFunctionOnNextCall(nonstrictCallStrict);
      strictAssignToUndefined(i);
    } catch (e) {
      assertInstanceof(e, ReferenceError);
      assertEquals(MAX, i);
      return;
    }
  }
  fail("ReferenceError after MAX iterations", "no exception");
})();
